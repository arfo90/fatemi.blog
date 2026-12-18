---
title: "How you can go wrong with Microservices"
date: 2015-10-29 17:19:31 +0000
layout: post
description: "Lessons from building microservices: too much technology flexibility, ignoring Conway's law and service borders, and a poor CI and deployment plan can make them a nightmare."
image: /assets/images/posts/microservices-cover.jpeg
tags: [microservices, architecture, software development]
---

![How you can go wrong with Microservices](/assets/images/posts/microservices-cover.jpeg)

Microservices for sure is one of the hot topic right now in the industry. Many dev teams migrated or are migrating to it. Microservice architecture has simple idea to break software into small and independent services that work together which is exact opposite idea of classic monolithic systems.

The core idea is not something entirely new, and in bigger picture it has some SOA characteristics. It address the major issues that dev teams struggle with monolithic type and tries to tackle it by breaking the system into small, autonomous components. Microservices reinforces module boundaries, technology diversity and scalability. Check the Martin Fowler [article](http://martinfowler.com/articles/microservices.html) about microservices if you are interested to know more, but here I want share my own experience with building microservice services during past years and how it can become your nightmare instead of solution.

## Too much flexibility (with technology)

Microservices are independent services, they can be developed and deployed independently. It means unlike monolithic based software you can pick different technologies for each services. for instance a project consists of 20 different services can be done by using 20 different program languages, it might be extreme but possible.

Having such flexibility is not a bad thing generally, it solves lots of problems from project management point of view to technical side and people love it as well, however things get messy when your project has gigantic technology stack and services written in three or four different languages.

### It damages reusability

Even though code bases are separated and isolated from each other but still, having code reusability is possible in some degree through packaging libraries across services i.e gems. However reusability might not be possible to practice when you are dealing with diverse stack.

### Developer’s headache

Maybe coding in three different languages (or more) during one single day was a dream for me when I was younger but in reality it is just a headache, specially when you have .Net in your list. Beside remembering syntax and structure (which is not a big issue to be honest), you need to make sure your devbox can support all languages at same time which is real pain!

Too much flexibility can be painful and you can abuse it while developing your services. my suggestion is try to avoid it and pick one main language, but sometimes you might need to pick better tool to finish the job and in that case it doesn’t hurt to be a little diverse and use **Complementary** second language.

## Forgetting about Conway law and respecting borders

It is a vital mistake if we discard the human effects on development process. The way people interact with each others and across organization in general has direct effects on all decisions in different levels. Specially the way we develop software in recent years from different locations and far from each others.

In other word poor communication and relation among teams and different levels might end up with poor design and bad decisions (or slow)

> organizations which design systems … are constrained to produce designs which are copies of the communication [structures](https://en.wikipedia.org/wiki/Organizational_structure) of these organization — Melvin Conway

But how can you tackle this issue ? the bad news is you cannot! you can not solve the human issues completely, however you can reduce it and microservices can help you to do so.

As mentioned microservices reinforce modular structure, and isolate internal from outside world. This allows teams to have ownership over their module and being fully responsible for development and even deployment process and interact with outside world through APIs which supposedly reduce a lot of noises and unnecessary communication with outside of team.

In bigger picture your teams own their services which they develop and deploy independently and doesn’t really matter what is the culture of teams as long as service can talk to each other.

However in monolithic way teams can easily cross the borders and couple logic together. Sometime renaming a method is developer’s nightmare and as we more couple stuff together, it would be harder to make decision as we have different opinions on how we should proceed.

Losing module boundaries in microservices can be lethal, if another team needs special feature don’t allow them to work around by adding it to your service code base.

## Poor CI and deployment plan

Beware, if you want do microservices without following DevOps practices you are in deep shit. imagine you have 20 over services (At least), three different environments, in that kind of analogy deploying your project might give any Admin guy three different type of stroke.

Unlike monolithic project which needs single script to deploy to your production environment, when you deal with microservices you need to have deployment process and plan for each one of your services.

It better to integrate new changes as soon as possible since you are not only serve your customer but other dev teams as well.

Having a robust infrastructure is key to success, where you have CI pipelines in place along with handful of automation tools that does all deployment and test donkey work for you and of course auto scaling and full monitoring.

In fact microservices is the main reason that we hear a lot about tools like docker or chef these days.

## wrap up…

Microservices can boost your project in many ways. It is truly an agile and modern architecture which tries to tackle classical software development issues, however this world has its own rules and if you don’t want respect them, soon you’ll miss your old monolithic way of development.

---

*Originally published in [Microservices Practitioner Articles](https://medium.com/adopting-microservices-architecture) on [Medium](https://medium.com/adopting-microservices-architecture/how-you-can-go-wrong-with-microservices-a336482aab44).*
