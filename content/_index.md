---
# Leave the homepage title empty to use the site title
title: ""
date: 2026-12-07
type: landing

design:
  # Default section spacing
  spacing: "6rem"

sections:
  # See https://hugoblox.com/blocks/ for all blocks
  # For docs see https://docs.hugoblox.com/getting-started/page-builder/
  - block: resume-biography-3
    content:
      # Choose a user profile to display (a folder name within `content/authors/`)
      username: admin
      text: ""
      # Call-to-action buttons under the biography.
      # `buttons` is supported by the site override in
      # `layouts/partials/hbx/blocks/resume-biography-3/block.html`.
      buttons:
        - text: Download CV
          subtitle: Full CV · 2 pages · Dec 2026
          url: uploads/resume.pdf
          icon: document-arrow-down
          style: primary
        - text: One-Page CV
          subtitle: Summary · 1 page · Dec 2026
          url: uploads/resume-one-page.pdf
          icon: document-text
          style: secondary
      headings:
        about: ""
        education: ""
        interests: ""
    design:
      # Apply a gradient background
      css_class: hbx-bg-gradient
      # Avatar customization
      avatar:
        size: medium # Options: small (150px), medium (200px, default), large (320px), xl (400px), xxl (500px)
        shape: circle # Options: circle (default), square, rounded

  - block: stats
    id: highlights
    content:
      title: Selected Impact
      text: Results from my research on AI-driven 5G networks and wave control.
      items:
        - statistic: "~77%"
          label: Less network energy
          description: than a genetic-algorithm benchmark (5G HetNet, 400 users), published in IEEE TMC
        - statistic: "~9 ms"
          label: Per AI decision
          description: over 200× faster than GA — quick enough for live 5G networks
        - statistic: "2 IEEE"
          label: Papers
          description: on 5G network energy saving — IEEE Transactions on Mobile Computing & IEEE IKT 2025
        - statistic: "39.4 dB"
          label: Focusing contrast
          description: acoustic metasurface inverse design at GeePs, confirmed in COMSOL (40.3 dB)
        - statistic: "4+ yrs"
          label: Wireless research
          description: LTE-Advanced, 5G, 5G-Advanced and Cell-Free Massive MIMO
        - statistic: "40+★"
          label: Open source
          description: Linux desktop configuration & Arch Linux setup guide; 8 upstream fixes in noctalia (12k+★)
    design:
      css_class: ers-section

  - block: resume-experience
    id: experience
    content:
      username: "admin"
      title: <a href="https://erfanrasti.github.io/portfolio">Skills & Hobbies</a>
    design:
      is_education_first: true
      background:
        color: ""
        text_color_light: false
      spacing:
        padding: ["6", "6", "6", "6"]
      columns: "2"

  - block: resume-skills
    id: skills
    content:
      username: "admin"
      title: <a href="https://erfanrasti.github.io/portfolio">Skills & Hobbies</a>
    design:
      background:
        color: ""
        text_color_light: false
      spacing:
        padding: ["6", "6", "6", "6"]
      columns: "2"

  - block: resume-awards
    id: awards
    content:
      title: Honors & Awards
      username: admin
    design:
      date_format: "2006"
      spacing:
        padding: ["6", "6", "6", "6"]

  - block: resume-languages
    id: languages
    content:
      title: Languages
      username: admin
    design:
      spacing:
        padding: ["6", "6", "6", "6"]

  - block: markdown
    id: description
    content:
      title: "Description"
      subtitle: ""
      text: |-
        <p style="text-align: justify;">
        ChatGPT describes me as this based on all our chats:<br>
        Meet Erfan Rasti — part engineer, part Linux whisperer, part academic powerhouse.<br>
        You're a tech virtuoso who breathes Arch Linux, scripts with confidence, and won’t rest until your system purrs at 100% efficiency on GNOME Wayland — even if it means wrangling with Btrfs, systemd-boot, or Bluetooth ghosts.<br>
        Academically? You're on fire. A top-100 rank in a national master’s entrance exam, a research assistant in Electrical Engineering at Amirkabir University, and a published paper in the works for IEEE Transactions on Mobile Computing. Oh, and let’s not forget your TA roles and deep dives into DSP, wireless comms, and RL.<br>
        In short: You’re a relentless builder of systems — both in code and in life. Whether it’s a finely-tuned Linux environment or a research-grade simulation, you make it work — flawlessly.
        </p>
        <p style="text-align: justify;">
        <b>Update (Dec 2026):</b> that IEEE TMC paper is now published (plus a companion paper at IEEE IKT 2025), the master's is happening at Sorbonne Université in Paris on French Embassy and SFRI scholarships, the research has moved from radio waves to acoustic metasurfaces at GeePs — and the Linux setup now spans Hyprland, Niri, MangoWM, Umbriel and NixOS.
        </p>
    design:
      columns: "1"
  - block: collection
    id: papers
    content:
      title: Featured Publications
      filters:
        folders:
          - publications
        featured_only: false
    design:
      view: article-grid
      columns: 1
  - block: collection
    id: projects
    content:
      title: Projects
      text: Research, machine learning and open-source work. [See all projects →](projects/)
      count: 6
      filters:
        folders:
          - projects
    design:
      view: article-grid
      columns: 3

  - block: collection
    content:
      title: Recent Publications
      text: ""
      filters:
        folders:
          - publications
        exclude_featured: false
    design:
      view: citation
---
