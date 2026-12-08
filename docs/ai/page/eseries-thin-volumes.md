# Thin Provisioning with E-Series on SANtricity 12.1

The only thing that works (for Thin Provisioning)

The only way to get Thin Provisioning work on SANtricity 12.1:
- On E-Series E4000 models (other models won't work; E5700 and older non-EF worked, too)
- with DDP (classic RAID won't work)
- and RAID 6-style (RAID 1-style volumes on DDP won't work)

![TP on E4000](/assets/images/santricity-thin-volumes-00.png)
