# Plain-Markdown copies of the blog for AI agents and other tools.
#
# For every post this writes /<post-url>/index.md (the post's Markdown with a
# short header), and it writes /llms-full.txt with every post in one file.
# /llms.txt (the index agents read first) is a normal Liquid page at the root.
# Links to /assets/... are made absolute so the Markdown works on its own.

module AgentMarkdown
  class Generator < Jekyll::Generator
    safe true
    priority :lowest

    def generate(site)
      base = site.config["url"].to_s.chomp("/") + site.config["baseurl"].to_s.chomp("/")
      posts = site.posts.docs.reject { |p| p.data["published"] == false }.sort_by(&:date).reverse

      full = +"# #{site.config["title"]}\n\n"
      full << "> #{site.config["description"]}\n\n" if site.config["description"]
      full << "Every post on #{base}/, newest first, as Markdown.\n"

      posts.each do |post|
        text = markdown_for(post, base)
        dir = post.url.end_with?("/") ? post.url : File.dirname(post.url) + "/"
        site.pages << file(site, dir, "index.md", text)
        full << "\n---\n\n" << text
      end

      site.pages << file(site, "/", "llms-full.txt", full)
    end

    private

    def markdown_for(post, base)
      d = post.data
      header = +"# #{d["title"]}\n\n"
      header << "- URL: #{base}#{post.url}\n"
      header << "- Author: #{author_name(post)}\n"
      header << "- Published: #{post.date.strftime("%Y-%m-%d")}\n"
      header << "- Tags: #{Array(d["tags"]).join(", ")}\n" unless Array(d["tags"]).empty?
      header << "- Summary: #{d["description"]}\n" if d["description"]
      body = post.content.to_s.gsub(/(\]\(|src=")\//) { "#{$1}#{base}/" }
      "#{header}\n#{body.strip}\n"
    end

    def author_name(post)
      a = post.data["author"] || post.site.config["author"]
      a.is_a?(Hash) ? a["name"] : a.to_s
    end

    # The page is named with a ".txt" extension so Jekyll copies the text as-is
    # instead of converting Markdown to HTML; the permalink sets the real name.
    def file(site, dir, name, content)
      page = Jekyll::PageWithoutAFile.new(site, site.source, dir, "#{File.basename(name, ".*")}.txt")
      page.content = content
      page.data["permalink"] = File.join(dir, name)
      page.data["layout"] = nil
      page.data["sitemap"] = false
      page
    end
  end
end
