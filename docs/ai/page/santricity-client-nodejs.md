# NodeJS client for SANtricity (NetApp E-Series)

How to connect to E-Series with JavaScript client

- Simplest answer: create your client
- The other one: [use my SANtricity client library](https://github.com/scaleoutsean/santricity-client)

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

Which one is correct or "better", that depends. YMMV.
