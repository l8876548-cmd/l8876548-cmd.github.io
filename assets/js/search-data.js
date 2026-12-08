
const currentUrl = window.location.href;
const siteUrl = "https://l8876548-cmd.github.io";
let updatedUrl = currentUrl.replace("https://l8876548-cmd.github.io", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("".length > 0) {
  updatedUrl = updatedUrl.replace("/", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation menu",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles in reverse chronological order.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects in reservoir drought operation, drought-limited water level determination, and hydrological risk prevention.",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "Curriculum Vitae of Zhiyi Liu (刘至一).",
          section: "Navigation menu",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-two-papers-on-drought-limited-water-levels-of-the-three-gorges-reservoir-advances-in-water-science-and-emergency-backup-reservoirs-water-resources-protection-first-author-were-published",
          title: 'Two papers on drought-limited water levels of the Three Gorges Reservoir (Advances in...',
          description: "",
          section: "News",},{id: "news-our-paper-controlling-drought-limited-water-level-in-the-reservoir-using-emergency-water-under-extreme-drought-condition-was-published-in-transactions-of-the-csae-vol-42-no-1",
          title: 'Our paper “Controlling drought-limited water level in the reservoir using emergency water under...',
          description: "",
          section: "News",},{id: "news-our-paper-optimization-method-of-lstm-incoming-water-forecasting-model-for-reservoir-scheduling-was-published-online-in-journal-of-china-institute-of-water-resources-and-hydropower-research",
          title: 'Our paper “Optimization method of LSTM incoming water forecasting model for reservoir scheduling”...',
          description: "",
          section: "News",},{id: "news-started-ph-d-studies-in-cartography-and-geographic-information-system-at-capital-normal-university-jointly-trained-with-iwhr",
          title: 'Started Ph.D. studies in Cartography and Geographic Information System at Capital Normal University...',
          description: "",
          section: "News",},{id: "projects-extreme-drought-dlwl-amp-smart-emergency-operation",
          title: 'Extreme Drought DLWL &amp;amp; Smart Emergency Operation',
          description: "National Key R&amp;D Program of China (No. 2021YFC3000205, Completed)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_national_key_rd/";
            },},{id: "projects-high-temperature-drought-risk-prevention-in-beijing-tianjin-hebei",
          title: 'High-Temperature Drought Risk Prevention in Beijing-Tianjin-Hebei',
          description: "Beijing-Tianjin-Hebei National Science &amp; Technology Major Project (No. 2025ZD1208303, Ongoing)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_bth_major_project/";
            },},{id: "projects-three-gorges-reservoir-dlwl-impact-amp-decision-mechanism",
          title: 'Three Gorges Reservoir DLWL Impact &amp;amp; Decision Mechanism',
          description: "Enterprise Collaborative Project (No. 2423020036, Completed)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_three_gorges/";
            },},{id: "projects-water-storage-warning-thresholds-of-municipal-hydraulic-projects",
          title: 'Water Storage Warning Thresholds of Municipal Hydraulic Projects',
          description: "Regional Research Project (Completed · Integrated into Chongqing Smart Hydraulic Engineering Management System)",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_municipal_storage_threshold/";
            },},{
        id: 'social-email',
        title: 'Send an email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%32%32%33%30%39%30%32%32%31%30@%63%6E%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/l8876548-cmd", "_blank");
        },
      },{
          id: 'lang-zh-cn',
          title: 'zh-cn',
          section: 'Languages',
          handler: () => {
            window.location.href = "/zh-cn" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
