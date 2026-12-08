
const currentUrl = window.location.href;
const siteUrl = "https://l8876548-cmd.github.io";
let updatedUrl = currentUrl.replace("https://l8876548-cmd.github.io", "");
if (currentUrl.length == updatedUrl.length && currentUrl.startsWith("http://127.0.0.1")) {
  const otherSiteUrl = siteUrl.replace("localhost", "127.0.0.1");
  updatedUrl = currentUrl.replace(otherSiteUrl + "", "");
}
if ("zh-cn".length > 0) {
  updatedUrl = updatedUrl.replace("/zh-cn", "");
}
// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-首页",
    title: "首页",
    section: "页面导航",
    handler: () => {
      window.location.href = "/zh-cn/";
    },
  },{id: "nav-论文发表",
          title: "论文发表",
          description: "已发表及网络首发期刊论文（按发表时间倒序排列），支持关键词检索与 BibTeX 导出。",
          section: "页面导航",
          handler: () => {
            window.location.href = "/zh-cn/publications/";
          },
        },{id: "nav-科研项目",
          title: "科研项目",
          description: "参与的国家级科研课题、企业横向项目及地方水资源研究项目。",
          section: "页面导航",
          handler: () => {
            window.location.href = "/zh-cn/projects/";
          },
        },{id: "nav-个人简历",
          title: "个人简历",
          description: "刘至一（Zhiyi Liu）的个人学术简历。",
          section: "页面导航",
          handler: () => {
            window.location.href = "/zh-cn/cv/";
          },
        },{id: "news-第一作者论文-抗旱应急备用水库旱限水位确定及运用规则研究-水资源保护-与第二作者论文-三峡水库旱限水位确定及运用方式-水科学进展-正式发表",
          title: '第一作者论文《抗旱应急备用水库旱限水位确定及运用规则研究》（《水资源保护》）与第二作者论文《三峡水库旱限水位确定及运用方式》（《水科学进展》）正式发表。',
          description: "",
          section: "动态",},{id: "news-合作论文-考虑极端干旱应急需水的水库分级旱限水位动态控制-在-农业工程学报-第-42-卷第-1-期-正式发表",
          title: '合作论文《考虑极端干旱应急需水的水库分级旱限水位动态控制》在《农业工程学报》（第 42 卷第 1 期）正式发表。',
          description: "",
          section: "动态",},{id: "news-合作论文-面向水库调度的-lstm-来水预报模型优化方法-在-中国水利水电科学研究院学报-中英文-网络首发",
          title: '合作论文《面向水库调度的 LSTM 来水预报模型优化方法》在《中国水利水电科学研究院学报(中英文)》网络首发。',
          description: "",
          section: "动态",},{id: "news-进入首都师范大学攻读地图学与地理信息系统博士研究生-中国水利水电科学研究院联合培养",
          title: '进入首都师范大学攻读地图学与地理信息系统博士研究生（中国水利水电科学研究院联合培养）。',
          description: "",
          section: "动态",},{id: "projects-特大干旱条件下旱限-警-水位确定与抗旱应急智慧调度研究",
          title: '特大干旱条件下旱限（警）水位确定与抗旱应急智慧调度研究',
          description: "国家重点研发计划课题（项目编号：2021YFC3000205，已结题）",
          section: "科研项目",handler: () => {
              window.location.href = "/zh-cn/projects/1_national_key_rd/";
            },},{id: "projects-京津冀高温干旱风险适应性防控技术",
          title: '京津冀高温干旱风险适应性防控技术',
          description: "京津冀国家科技重大专项课题（项目编号：2025ZD1208303，在研）",
          section: "科研项目",handler: () => {
              window.location.href = "/zh-cn/projects/2_bth_major_project/";
            },},{id: "projects-三峡水库旱限水位调度影响评估与决策机制研究",
          title: '三峡水库旱限水位调度影响评估与决策机制研究',
          description: "企业横向项目（项目编号：2423020036，已结题）",
          section: "科研项目",handler: () => {
              window.location.href = "/zh-cn/projects/3_three_gorges/";
            },},{id: "projects-全市水利工程蓄水预警阈值研究",
          title: '全市水利工程蓄水预警阈值研究',
          description: "地方科研项目（已结题 · 成果已接入重庆市水利工程智管系统）",
          section: "科研项目",handler: () => {
              window.location.href = "/zh-cn/projects/4_municipal_storage_threshold/";
            },},{
        id: 'social-email',
        title: '发送邮件',
        section: '联系方式',
        handler: () => {
          window.open("mailto:%32%32%33%30%39%30%32%32%31%30@%63%6E%75.%65%64%75.%63%6E", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: '联系方式',
        handler: () => {
          window.open("https://github.com/l8876548-cmd", "_blank");
        },
      },{
          id: 'lang-en-us',
          title: 'en-us',
          section: '语言',
          handler: () => {
            window.location.href = "" + updatedUrl;
          },
        },{
      id: 'light-theme',
      title: '浅色主题',
      description: '切换为浅色主题',
      section: '主题',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: '深色主题',
      description: '切换为深色主题',
      section: '主题',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: '跟随系统',
      description: '跟随系统主题',
      section: '主题',
      handler: () => {
        setThemeSetting("system");
      },
    },];
