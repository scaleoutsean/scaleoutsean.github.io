# This blog in 2026

About this blog and personal projects in 2026

## How it's been going

A year ago, I [wrote](/2025/12/22/this-blog-in-2025.html) what I thought about this blog in 2025 and what I expected in 2026. 

That post had a wish list of objectives I had hoped I could achieve in 2026: as I write about this blog in 2026 I will comment on that without repeating the entire laundry list.

### Popular posts in 2026

I have no idea.

Virtually all traffic on this blog is scraper bots indiscriminately hitting all posts from all years.

### Milestones achieved in 2026

I think I've done more than I imagined would be possible, in part thanks to AI coding assistants.

The blog is still created manually and keyed in by hand.

### Automation and integrations

In late 2025, [I wrote a post on re-automating E-Series](/2025/12/22/reautomating-eseries.html). That was my main over-reaching project for 2026.

I've created several updates at the end of that post for my own progress tracking, so the post now contains an overview of what has happened since.

I wanted to summarize them here at the end of this year, but that's not necessary - simply [click on that post](/2025/12/22/reautomating-eseries.html#updates) to see if interested.

I've automated a lot more than just E-Series in 2025, but E-Series was the worst in that regard, so it received more of my attention.

### Database workloads

Last year I said databases on E-Series were laughably neglected and I was 100% correct.

That continued in 2026, but not here: I've posted probably a dozen posts on E-Series with database workloads. (I'm not sure if NetApp posted even *one*).

Today, if you look for recent technical content on database and event streaming, there's more of it for E-Series than there is for ONTAP.

## My OSS and demo projects

All of the low-level code and infrastructure projects (various client libraries and plugins) I put on Github in 2026 were permissive OSS. Let's see the score for 2026 across all of these OSS projects from 2026 and all of the prior years:

- 0 pull requests from colleagues
- 0 pull requests from others

So, very much in line with previous years, and entirely expected!

High-level utilities and programs released as binaries in the second half of 2026 saved me money and time, which was great.

My favorite projects from 2026 and what I like about them (in my subjective opinion):

- `sg-cosi` - very nicely scoped, and still better than the official driver that came out later in Trident COSI
- OpenSharing Server implementation for StorageGRID - very timely, nicely scoped, still the only OpenSharing solution for any NetApp product
- SANtricity CSI (OSS) - well-designed, it's worked very well for me, it put E-Series back on the radar of customers and partners, and it's enabled many of the E-Series solutions I wrote about in 2026 (all databases, Kubernetes, analytics, some AI)
- SolidFire CSI (OSS) - really well-designed and much better than the official driver

Solutions-wise, I like all of the solutions I wrote about (see the Archive, there are dozens of posts). Almost all used OSS and binary utilities I created to enable them for everyone.

## What worked well

I used an AI voice to narrate my demo videos in the second half of 2026. The way that worked wasn't automated: I type the exact text and run text-to-voice. It takes more time than recording own voice, but it sounds better.

what also worked well was development and hands-on work, because I've spent hundreds of hours on hands-on work this year. I learned some new things and remembered some of the stuff I had forgotten.

After spending months on re-automating E-Series, I caught up with some of the AI stuff that happened in late 2025 and first half of 2026, and did a lot of work on StorageGRID, including two unexpected projects (OpenSharing, sg-cosi) and half a dozen different solutions.

## What worked *extremely* well

### AI-mediated reach-out

Some two months ago, around October 2026, I thought about the contradiction between restricting bots (to get more accurate feedback from visitor metrics) and reaching as much audience as possible. I decided to:

- make the site much more friendly for bots
- allow more bot traffic

I wanted to maximize the dissemination of my Web and Github content. This is how my (bot) visitor Web stats looks now (stats for the last 7 days).

![AS scraping in 2026](/assets/images/blog-in-2026-bots-01.png)

Thousands of visits every week. Thousands!

Also, my OSS repositories on Github are cloned hundreds of times every month.

This blog used to have 40-50 human visitors on weekdays. Now it's close to zero.

Does this count as success? On the one had hand, it does.

I have no way to tell for sure, obviously, but I have hints like these stats above and Web stats.

I also have "AI answer" stats. This is when LLMs query pages to generate answers. Also, these are 7 day summary statistics from today.

![AI-assisted answers in 2026](/assets/images/blog-in-2026-bots-02.png)

This blog's content is used in hundreds of AI answers every week - roughly the same as it was when humans used to visit.

Considering the main objectives for 2026 - re-automate E-Series and spread that Word - that worked really well as my reach has never been better.

But, I knew the problems from 2025 would become worse:

- Number of answers pales in comparison with the amount of scraping visits
- The worst part is I cannot tell which is which
- I have no idea which particular content is useful
- I have no idea which content to create, or improve

That's not ideal to say the least, but the primary goal was to reach E-Series and StorageGRID users. Something had to give.

### Views on tech trends

I've been harping on the same 2-3 things this whole year, much of it not yet mainstream enterprise thinking, and I'm happy how it's turned out:

- E-Series has regained some of its standing (at least on the Internet and in LLMs' minds, but a lot of people rely on that more than anything else these days), and the concept of "reliable RAID with RF3 on apps and warm data movement to S3 is all you need" has been winning everywhere.
- I did a ton more work with StorageGRID, much of it related to datalakes, AI and hybrid cloud use cases. All have been aligned with latest trends, some of it much more detailed and useful than any StorageGRID-related content on the Internet.

I spotted that opportunity for E-Series in modern workloads (including Kubernetes) years ago - that's part of the reason I started this blog in 2020 - but the gap between readiness and what it takes to realize those opportunities was huge (see that re-automate post again). Even with AI, it took me months of work in spare time to close (most of) it.

On both E-Series and StorageGRID, I've been very correct and any partner or customer who used those hints is likely better off today.

## Plan for 2027

I think 2026 was my best blogging year ever: I targeted what I saw as two biggest opportunities - E-Series in modern workloads and StorageGRID in AI. I've achieved much more than I planned.

I created more content and code than ever and let bots consume it all. Today, when you get good quality answers for E-Series from coding assistants and chatbots, a lot of that is coming from this blog and my Github repositories (because no one else creates any E-Series content). AI assistants were pretty useless for E-Series early this year. Now, they're much smarter, so even if you don't use my Github content, AI spits it out for you. Mission accomplished.

What does that mean for this blog in 2027?

Considering the trends described above, my personal ROI on developing Web and video content, and maintaining these projects is going to zero. There's zero visibility and no feedback loop, so it's time for Plan B.

My plan for next year:

|  Activity | 2025 | 2026 |Plan for >=2027 |
| :---- |  :---   | :---  | :---- | 
| Blog  | Frequent | Frequent | Monthly |
| Video demos | Monthly  (on average) | Monthly | 0 |
| Github| OSS only | OSS + free binaries | OSS projects -> sustaining, free binary tools -> 0 |

TLDR;

- **Blog**: New blog posts will be very rare.
- **Video demos** (on Rumble): I don't think I'll make any.
- **Github**: New public Github repositories that are *not* low-level API libraries will be rare. Most of my existing projects will not be maintained going forward, due to a lack of contributions and/or feedback. I'll sustain everything I can for at least another quarter. Modern AI assistants are powerful enough to take care of sustaining.

Maybe I'll more active on X where it takes a lot less effort to participate and there's some interaction.

I am still thinking if I should run a Web site with Web-based tools and application demos. If I do it, that will be limited access and somewhat high-level due to no lab recordings or source code examples.

But Christmas has come early this year: the "gift" from shutting down all the VMs and containers I've been running for this blog and demo videos for years will be approximately 150 GB RAM, 0.5 TB of NVMe space, and less fan noise every day.

![Christmas has come early](/assets/images/blog-in-2026.jpg)

Happy Holidays!
