# Thin Provisioning with E-Series on SANtricity 12.1

The only thing that works (for Thin Provisioning)

The only way to get Thin Provisioning work on SANtricity 12.1:
- On E-Series E4000 models (other models won't work; E5700 and older non-EF worked, too)
- with DDP (classic RAID won't work)
- and RAID 6-style (RAID 1-style volumes on DDP won't work)

![TP on E4000](/assets/images/santricity-thin-volumes-00.png)

The docs tell you to use smcli because they won't implement the "feature" in the Web UI.

Yeah, [no](/2026/01/05/eseries-santricity-smcli-client). 

I suggest using JSON or `New-SANtricityThinVolume` from my PowerShell module.

```json
{
  "metaTags": [
    {
      "key": "thicc",
      "value": "false"
    }
  ],
  "raidLevel": "raid1",
  "name": "thinn2",
  "poolId": "3233343536373839303134363100000000000000",
  "sizeUnit": "gb",
  "virtualSize": "200",
  "maximumRepositorySize": "256",
  "repositorySize": "32"
}
```

Mount 'em with `discard` or use `fstrim` daily to [keep 'em thin](https://docs.netapp.com/us-en/e-series-santricity/sm-storage/comparison-between-thick-volumes-and-thin-volumes.html).
