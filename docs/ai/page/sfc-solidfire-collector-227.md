# SolidFire Collector v2.2.7

Performance monitoring for the best NetApp storage product gets another update

## SFC v2.2.7

SolidFire Collector (SFC) [v2.2.7](https://github.com/scaleoutsean/sfc/releases/tag/v2.2.7) has been released.

![InfluxDB Explorer in SFC v2.2.7](/assets/images/sfc-227-00-explorer.png)

**What's new** and noteworthy:

- Refresh of all major packages - InfluxDB 3, SFC base OS and the optional Versity S3 Gateway (if you tier InfluxDB data to Versity S3 Gateway attached to E-Series with NL-SAS, for example)
- InfluxDB dashboard for SQL language (I finally got to it, as the existing sample dashboard was using the functional, but old InfluxQL)
- Many small integration fixes related to deployment scripts and packaging
- Down-sampling plugin has been deprecated because this InfluxDB 3 *minor* update breaks it and I've never heard of anyone who uses it, so why bother fixing it

## SFC and MCP

I think SFC was the first NetApp product (and E-Series was the second) with MCP functionality.

Not the toy MCP server I released for SolidFire, but InfluxDB Explorer that was available when SFC v2 came out in 2025.

That's why this isn't in that "what's new" list: InfluxDB Explorer is still included, and it was updates and refreshed.

I don't mention it because it's new, but because a year and a half later, I have people asking me about MCP as if it's latest and greatest. It is great, but it's not new.

As a reminder, this is how it was and how it still is in v2.2.7:

![MCP server](/assets/images/sfc-227-01-mcp.png)

- (1) in **Configure > Integrations**, pick an LLM shop
- (2) paste your API KEY
- (3) use example template from Custom Database Instructions to explain what you're after

And that gives you MCP with natural language queries. Is this perfect? It's not bad (I used it last year, when it supported Grok), but you need to create some instructions for AI to know what's what.

Since I recently released a non-toy [SolidFire MCP Server](https://github.com/scaleoutsean/solidfire-mcp-server/), that thing already has some built-in instructions. [See the post to learn](/2026/11/23/keep-going-with-netapp-solidfire-mcp-server.html) what it doesn't have (hint: access to historic data). So, of course, I've updated SolidFire MCP Server to be able to access the SFC database.

Normally you'd do this (or view the same as panels in Grafana):

![InfluxDB volume stats](/assets/images/sfc-227-02-volume-stats.png)

With MCP:

- InfluxDB Explorer with AI integration can create these queries for you if you ask nicely, so you don't have to click around. The same as it was 2025 - InfluxDB can also push these as panels directly to Grafana - it's very slick
- SolidFire MCP can query InfluxDB for you, so you don't have to use InfluxDB explorer unless you want to

## Grafana 

The old (still supported, still better) InfluxQL sample dashboard now has a sibling, a SQL dashboard for the modern SQL dialect in InfluxDB 3.

![Grafana with Influx SQL](/assets/images/sfc-227-03-grafana-influx-sql.png)

This dashboard is smaller, but the documentation has had examples in both InfluxQL and SQL, so those can be used to expand the SQL dashboard in minutes.

## SolidFire MCP v1.2.0

This is what I mentioned earlier: if SolidFire MCP can see SFC's database, it can tell you what *was*, not just what is.

![Grafana with Influx SQL](/assets/images/sfc-227-04-solidfire-mcp.png)

- (1) it freakin' works! I mean, SolidFire MCP server can look up stuff in the SFC database
- (2) it's funny that SolidFire demo VM is restricted to 1 node maximum, but the API says 3 nodes are the minimum (which is true, for actual SolidFire clusters)

## Any good?

I don't know about SFC - decide by yourself - but what one can sense from (2) is that, because the API is not garbage, MCP works quite well with SFC. Credit for this goes to SolidFire designers and "AI industry".

While SFC may or may not be good, the potential for squeezing more out of SFC with MCP is there. Too bad they've killed the product, so there's not much point in exploiting that.

If I had my own cluster - rather than a Demo VM - I'd do a lot more to develop SolidFire MCP because SolidFire looks like it was made for AI. With a bit of work, both QoS and provisioning can be AIOps-ized without much risk.

## Conclusion

SolidFire was end-of-sale'd years ago. Not much has been done to improve it this entire decade. The number of users is dwindling. In the recent months, SFC has had 0 downloads per month. And yet, I develop for it with pleasure because NetApp has nothing else that comes even close.

SFC v2.2.7 and SolidFire MCP Server v1.2.0 can make SolidFire more valuable for anyone who still uses it.

Since v2, SFC has had no "roadmap" (i.e. I didn't have firm plans for it), but I may still add features to both.

> PSA: don't forget that it's easy to [protect your SolidFire API endpoint with TLS v1.3 and post-quantum cryptography (PQC)](/2025/10/10/post-quantum-crypto-proxy-for-solidfire-eseries-api.html)
