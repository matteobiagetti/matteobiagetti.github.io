// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "publications by year in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-people",
          title: "people",
          description: "Research group members",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-research",
          title: "research",
          description: "Research themes and current directions",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses and teaching activities",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-outreach",
          title: "outreach",
          description: "Public engagement and science communication activities",
          section: "Navigation",
          handler: () => {
            window.location.href = "/outreach/";
          },
        },{id: "post-google-gemini-updates-flash-1-5-gemma-2-and-project-astra",
        
          title: 'Google Gemini updates: Flash 1.5, Gemma 2 and Project Astra <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "We’re sharing updates across our Gemini family of models and a glimpse of Project Astra, our vision for the future of AI assistants.",
        section: "Posts",
        handler: () => {
          
            window.open("https://blog.google/technology/ai/google-gemini-update-flash-ai-assistant-io-2024/", "_blank");
          
        },
      },{id: "post-displaying-external-posts-on-your-al-folio-blog",
        
          title: 'Displaying External Posts on Your al-folio Blog <svg width="1.2rem" height="1.2rem" top=".5rem" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M17 13.5v6H5v-12h6m3-3h6v6m0-6-9 9" class="icon_svg-stroke" stroke="#999" stroke-width="1.5" fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"></path></svg>',
        
        description: "",
        section: "Posts",
        handler: () => {
          
            window.open("https://medium.com/@al-folio/displaying-external-posts-on-your-al-folio-blog-b60a1d241a0a?source=rss-17feae71c3c4------2", "_blank");
          
        },
      },{id: "news-new-preprint-available-the-geometry-of-tokens-in-internal-representations-of-large-language-models-on-arxiv-2501-10573",
          title: 'New preprint available: “The Geometry of Tokens in Internal Representations of Large Language...',
          description: "",
          section: "News",},{id: "news-our-paper-persistent-topological-features-in-large-language-models-has-been-accepted-at-icml-2025",
          title: 'Our paper “Persistent Topological Features in Large Language Models” has been accepted at...',
          description: "",
          section: "News",},{id: "news-workshop-on-geometry-topology-and-machine-learning",
          title: 'Workshop on Geometry, Topology and Machine Learning',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/gtml_2025/";
            },},{id: "news-excited-to-share-our-new-preprint-zigzag-persistence-of-neural-responses-to-time-varying-stimuli-now-on-arxiv-2603-03037-the-paper-has-been-accepted-in-the-proceedings-of-the-workshop-of-geometry-topology-and-machine-learning-gtml-2025",
          title: 'Excited to share our new preprint, “Zigzag Persistence of Neural Responses to Time-Varying...',
          description: "",
          section: "News",},{id: "news-on-13-march-karthik-successfully-defended-his-phd-thesis-in-physics-titled-from-language-models-to-cosmic-structures-a-geometric-perspective",
          title: 'On 13 March, Karthik successfully defended his PhD thesis in Physics, titled “From...',
          description: "",
          section: "News",},{id: "news-on-20th-march-enrico-got-his-master-s-degree-in-mathematics-for-data-science-at-the-università-di-trento-with-a-thesis-on-topological-multi-parameter-filtration-learning-an-application-to-medical-image-classification",
          title: 'On 20th March Enrico got his Master’s degree in Mathematics for Data Science...',
          description: "",
          section: "News",},{id: "news-new-preprint-available-topofisher-learning-topological-summary-statistics-by-maximizing-fisher-information-on-arxiv-2605-07720",
          title: 'New preprint available: “TopoFisher: Learning Topological Summary Statistics by Maximizing Fisher Information” on...',
          description: "",
          section: "News",},{id: "news-ana-fló-graduated-with-honors-from-the-master-s-in-data-management-and-curation-area-science-park-and-sissa-with-a-thesis-titled-enhancing-the-sensorium-dataset-for-fair-neuroscience-research",
          title: 'Ana Fló graduated with honors from the Master’s in Data Management and Curation...',
          description: "",
          section: "News",},{id: "news-two-of-our-papers-appear-in-the-gtml-2025-proceedings-pmlr-vol-325-zigzag-persistence-of-neural-responses-to-time-varying-stimuli-and-zigzag-persistence-of-large-language-models-representations-a-short-version-of-our-icml-2025-paper",
          title: 'Two of our papers appear in the GTML 2025 proceedings (PMLR, vol. 325):...',
          description: "",
          section: "News",},{id: "news-our-paper-the-intrinsic-dimension-of-prompts-in-internal-representations-of-large-language-models-has-been-accepted-at-transactions-on-machine-learning-research-tmlr",
          title: 'Our paper “The Intrinsic Dimension of Prompts in Internal Representations of Large Language...',
          description: "",
          section: "News",},{id: "news-gave-a-three-lecture-course-on-topological-data-analysis-for-cosmology-at-the-campagna-school-of-basic-science-2026-advanced-methods-for-the-physics-of-the-universe-campagna-sa-italy",
          title: 'Gave a three-lecture course on “Topological Data Analysis for Cosmology” at the Campagna...',
          description: "",
          section: "News",},{id: "news-new-preprint-available-a-differentiability-framework-for-zigzag-persistent-homology-via-linear-interpolation-on-arxiv-2609-39242-with-enrico-and-clemens",
          title: 'New preprint available: “A differentiability framework for zigzag persistent homology via linear interpolation”...',
          description: "",
          section: "News",},{id: "news-our-paper-topofisher-learning-topological-summary-statistics-by-maximizing-fisher-information-has-been-accepted-at-neurips-2026-come-see-our-poster-in-paris-on-thursday-10-december-17-30-19-30",
          title: 'Our paper “TopoFisher: Learning Topological Summary Statistics by Maximizing Fisher Information” has been...',
          description: "",
          section: "News",},{id: "news-our-paper-a-differentiability-framework-for-zigzag-persistent-homology-via-linear-interpolation-has-been-accepted-at-iclr-2027",
          title: 'Our paper “A differentiability framework for zigzag persistent homology via linear interpolation” has...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%61%74%74%65%6F.%62%69%61%67%65%74%74%69@%61%72%65%61%73%63%69%65%6E%63%65%70%61%72%6B.%69%74", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/matteobiagetti", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/matteo-biagetti-a8172458", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=gueOQiIAAAAJ", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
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
