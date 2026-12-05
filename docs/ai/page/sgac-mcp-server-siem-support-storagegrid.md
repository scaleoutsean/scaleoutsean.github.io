# Query StorageGRID audit logs from a Web or text UI

Put SGAC log files to work for support, compliance, SIEM and more

## Introduction

As those who read this blog may know, SGAC (StorageGRID Auditlog Converter) is no longer OSS, which saves me time and effort. 

Since the [recent update](2026/11/25/sgac-storagegrid-audit-v050.html), the utility looks reasonably usable.

Because of that, now I can take the next step and do the AI stuff.

SGAC can convert StorageGRID audit log to Parquet and upload those files to an S3 bucket. I have four tenants: coke, pepsi, guy, and logs. `sacc` stands for StorageGRID account.

```sh
$ mc ls s3/sgac/public/
[2026-12-06 02:18:54 CST]     0B sacc=!missing/
[2026-12-06 02:18:54 CST]     0B sacc=coke/
[2026-12-06 02:18:54 CST]     0B sacc=guy/
[2026-12-06 02:18:54 CST]     0B sacc=logs/
[2026-12-06 02:18:54 CST]     0B sacc=pepsi/
```

Access to these doesn't have to be open to all tenants or public, but for this particular path, it is made accessible to all tenants. Grid admin could run these for all tenants, for example, and give tenant admins own accounts in a "management tenant" account.

`s3/sgac/{tenant}/` could have a restrictive access policy and `s3/sgac/public/sacc=coke/` could have one as well. That's easy to change.

Point is: once data is on S3, we can query it from anywhere as long as our S3 keys are allowed by bucket policy.

## Query SGAC data from a Web or text UI

My app is a single page Web app that queries SGAC objects located in a Web bucket.

It lets me see everything in `s3/sgac/public/`, and has several often-used queries.

![SGAC UI with general features](/assets/images/sgac-mcp-01-web-overall.png)

Selecting any takes approximately 1 second to run even across all dates (months of logs), which isn't bad.

`!missing` is where StorageGRID tenant account isn't in the log line, and those are usually actions *not* associated with a tenant, such as any S3 events created by StorageGRID **grid** admin.

![SGAC UI for grid admin](/assets/images/sgac-mcp-02-grid-admin-ui.png)

Other than that, I can click on any tenant name on the left hand side to search tenant-specific audit logs, which then looks at Parquet files in the paths for the tenant, such as `s3/sgac/public/sacc=coke/<date>/`.

Say, we want to see how some specific object has been accessed. This is the `guy` tenant.

![SGAC UI for tenant admin - object access](/assets/images/sgac-mcp-03-tenant-access.png)

At the very bottom you can see a SQL statement, which is the stuff that's already in the SGAC repository readme, and you could also execute it from the CLI as explained in there, but here it's much easier - paste a bucket name and S3 key and just click once.

To take this to the next logical step, we can create a UI, web or text, to make canned queries: SGAC MCP server.

![SGAC MCP TUI](/assets/images/sgac-mcp-00-tui.png)

This server is the `stdio` type (runs locally on the client) and has five tools, for those who want simpler access without a browser. If we need to find what happened to an object, we can do that from the shell by simply asking.

## Wrap up

This shows how SGAC can be used for general grid support and management, SIEM and other use cases, and don't miss the fact that any user who's allowed to access the bucket can ask these questions using a generic SQL client or a LLM (if they install the MCP server).

We can even have agents that use it for new use cases. Maybe when they work on solving application bugs or other tasks. We don't need to know - we just need to let them access in the way that matches our policies and then they can make use of information enterprise already has without anyone creating new apps. 

The Web UI is an app, of course, but it doesn't need more than a handful of queries that people use all the time.

In this way, we have full visibility into current and historic bucket inventories, as well as audit (and access, I didn't mention those today, but SGAC works with them, too) logs. End-to-end, nothing is missing, it's cheap (incremental, both audit logs and SGII inventory), almost instantaneous, and you can run these queries from anywhere.

This is my second MCP server for StorageGRID (the first is MCP for documentation). I will expand it to also search [SGII](/2026/11/20/sgii-index-storage-grid-inventory-elasticsearch.html) (StorageGRID bucket incremental inventory) tables. I have no plans to publish this server because I haven't heard of anyone who uses SGAC or SGII for anything.
