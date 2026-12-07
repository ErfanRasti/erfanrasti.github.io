---
title: "A User-Centric Energy-Saving Method for Dynamic 5G Heterogeneous Networks Using Deep Reinforcement Learning"
summary: "DQN/DDPG agents that put 5G small cells to sleep: ~77% less energy than a genetic-algorithm baseline, with ~9 ms decisions."
date: "2024-08-01"
period: "Dec 2023 – Aug 2024"
category: "Research"
order: 1
featured: true
tags: ["Energy-Saving", "5G", "DRL"]
image: "/images/projects/user-centric-energy-saving.webp"
imageAlt: "DQN architecture with online and target Q-networks, replay memory and an anti-abrupt module"
imageCredit: {"label": "IEEE Xplore", "url": "https://ieeexplore.ieee.org/document/11049041"}
links: [{"label": "Paper", "url": "https://ieeexplore.ieee.org/document/11049041"}, {"label": "Journal article", "url": "/publications/journal-article/"}, {"label": "IKT 2025 paper", "url": "/publications/conference-paper-ikt2025/"}, {"label": "Portfolio", "url": "https://erfanrasti.github.io/portfolio/"}]
---

In this project, we design a user-centric algorithm utilizing deep reinforcement learning to minimize the total power consumption of the network while also considering the optimality of the aggregate delay.

- AUT Wireless Research Lab, Dec 2023 – Aug 2024.
- DQN/DDPG agents switch 5G small cells between **on / sleep / off** modes, guarded by an anti-abrupt transition mechanism.
- At 400 users the network uses only **22.97%** of the energy of a genetic-algorithm baseline (**~77% less**), with delay close to the all-on case.
- Decision time is **~9 ms**, 0.45% of GA's and 0.79% of PSO's runtime, fast enough for real-time 5G operation.
- Published in [IEEE Transactions on Mobile Computing (2025)](/publications/journal-article/) and [IEEE IKT 2025](/publications/conference-paper-ikt2025/).
