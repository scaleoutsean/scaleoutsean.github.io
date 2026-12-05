# NodeJS client for SANtricity (NetApp E-Series)

How to connect to E-Series with NodeJS

## How can NodeJS users approach SANtricity automation

- Simplest answer: create your SANtricity client
- Another answer: [use my SANtricity client library](https://github.com/scaleoutsean/santricity-client) for NodeJS server-side program. It uses Node APIs and Pyodide.

```js
import { createClient } from "santricity-client";

const client = await createClient({
  baseUrl: "https://array01.example.com:8443/devmgr/v2",
  username: "admin",
  password: "secret",
  systemId: "600A098000F63714000000005E79C17C",
  releaseVersion: "12.1",
});

try {
  const pools = await client.call("pools.list");
  const volume = await client.call("volumes.get", ["02000000..."]);
  const custom = await client.request("GET", "/something-else");
  const mapped = await client.runPython(`
client.reports.mappings()
`);
  console.log({ pools, volume, custom, mapped });
} finally {
  await client.close();
}
```

## Conclusion

Which one is correct or "better", that depends. 

If you just need to create or delete a volume, DIY is fine. YMMV.

I'll use my library because it does stuff. I could use it to build a fancy Proxmox plugin and work around the [NVMe/RoCE sabotage in Proxmox 9.3](/2026/11/26/promox-93-netapp-solidfire-plugin.html#nvme-support-circus). It'd have to run a NodeJS app server, which would still be annoying, but I'll think about that and some other ideas I have in mind.
