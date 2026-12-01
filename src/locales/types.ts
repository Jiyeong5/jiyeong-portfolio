export type Locale = 'ko' | 'en' | 'zh';

export interface LocalizedText {
  ko: string;
  en: string;
  zh: string;
}

export interface UIStrings {
  langLabel: string;
  htmlLang: string;
  skipToContent: string;
  nav: {
    home: string;
    about: string;
    academics: string;
    projects: string;
    research: string;
    experiences: string;
    archive: string;
    contact: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    ctaProjects: string;
    ctaAbout: string;
    attendanceLabel: string;
    majorsLabel: string;
  };
  affiliations: {
    caption: string;
  };
  aboutSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    ctaMore: string;
    majorsTitle: string;
    translationNote: string;
  };
  numbersSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    sourceNote: string;
    cardCaption: string;
  };
  journeySection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    planBadge: string;
    planNote: string;
  };
  academicsSummary: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    totalCreditsLabel: string;
    priorAuditNote: string;
    gpaTrendLabel: string;
    ctaDetail: string;
  };
  beyondSummary: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    ctaDetail: string;
    globalLabel: string;
    languageLabel: string;
    activityLabel: string;
  };
  expertiseSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    subtitle: string;
    types: {
      researchInterest: string;
      projectExperience: string;
      projectCourseExperience: string;
      learningProjectExperience: string;
    };
  };
  featuredProjects: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    subtitle: string;
    ctaAll: string;
    viewDetail: string;
    contributionLabel: string;
    achievementsLabel: string;
    awardLabel: string;
    finalistLabel: string;
    inDevelopment: string;
  };
  honorsSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    scholarshipsTitle: string;
    honorsTitle: string;
    awardType: string;
    selectionType: string;
    selectionNotice: string;
    datePending: string;
  };
  researchSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    disclaimer: string;
    ctaAll: string;
    readNote: string;
    status: {
      study: string;
      inProgress: string;
    };
  };
  beyondEngineering: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    subtitle: string;
    sharing: {
      activityPrefix: string;
      periodLabel: string;
      affiliationLabel: string;
      hostLabel: string;
      programLabel: string;
      roleLabel: string;
      keyActivitiesLabel: string;
      achievementsLabel: string;
      reflectionKicker: string;
      videoKicker: string;
      videoPlayLabel: string;
      videoClickToPlay: string;
      videoKoreanNote: string;
      videoPrivateTitle: string;
      videoPrivateDesc: string;
      awardsKicker: string;
      awardsTitle: string;
      awardIssuerLabel: string;
      awardDateLabel: string;
      awardZoomHint: string;
      awardsKoreanNote: string;
      viewPublicPdf: string;
      downloadPublicPdf: string;
      publicPdfPrivacyNote: string;
      viewOnHomeSharing: string;
    };
  };
  goalsSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    futureNotice: string;
    shortTab: string;
    longTab: string;
    shortCardTitle: string;
    shortCardSub: string;
    longCardTitle: string;
    longCardSub: string;
    planTag: string;
  };
  coreValuesSection: {
    kicker: string;
    headingLead: string;
    headingEmphasis: string;
    mottoNote: string;
  };
  contactBanner: {
    kicker: string;
    ctaContact: string;
    copyEmail: string;
    copiedEmail: string;
  };
  footer: {
    mainLinks: string;
    exploreLinks: string;
    contactTitle: string;
    backToTop: string;
    privacyNote: string;
    copyright: string;
  };
  pages: {
    about: {
      title: string;
      subtitle: string;
      bioHeading: string;
      profileCardTitle: string;
      nameLabel: string;
      universityLabel: string;
      attendanceLabel: string;
      identityLabel: string;
    };
    academics: {
      title: string;
      subtitle: string;
      sourceBanner: string;
      gpaChartTitle: string;
      gpaChartSub: string;
      creditsChartTitle: string;
      creditsChartSub: string;
      semesterTableTitle: string;
      columns: {
        semester: string;
        credits: string;
        gpa: string;
        percentage: string;
        rank: string;
      };
      trackerTitle: string;
      trackerSub: string;
      filters: {
        all: string;
        unmet: string;
        major: string;
        general: string;
      };
      trackerColumns: {
        status: string;
        category: string;
        area: string;
        required: string;
        earned: string;
        remaining: string;
        progress: string;
      };
      statusLabels: {
        met: string;
        inProgress: string;
        reference: string;
      };
      aiAgentCard: {
        kicker: string;
        title: string;
        confirmedLabel: string;
        confirmedValue: string;
        pendingLabel: string;
        pendingValue: string;
        note: string;
      };
      courseworkTitle: string;
      courseworkSub: string;
      courseTabs: {
        primary: string;
        chinese: string;
        aiAgent: string;
        freeElective: string;
      };
      courseColumns: {
        course: string;
        term: string;
        credits: string;
        grade: string;
      };
      pendingGrade: string;
      pendingCourseNote: string;
      notApplicable: string;
      totalRowLabel: string;
    };
    projects: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      countLabel: string;
      emptyState: string;
      resetFilters: string;
      featuredLabel: string;
      dateUnconfirmed: string;
      detail: {
        backToList: string;
        overviewTitle: string;
        contributionTitle: string;
        recognitionTitle: string;
        keywordsTitle: string;
        periodLabel: string;
        categoryLabel: string;
        statusLabel: string;
        statusCompleted: string;
        statusInDevelopment: string;
        linksTitle: string;
        github: string;
        liveDemo: string;
        slides: string;
        visualNote: string;
        relatedTitle: string;
        notFoundTitle: string;
        notFoundDesc: string;
        architectureKicker: string;
        architectureTitle: string;
        architectureZoomHint: string;
        architectureLayersTitle: string;
        metricsKicker: string;
        metricsTitle: string;
        metricsSandboxBadge: string;
        teamOutcomesTitle: string;
        personalContributionsTitle: string;
        resourcesKicker: string;
        resourcesTitle: string;
        resourcesSubtitle: string;
        viewDocument: string;
        downloadPdf: string;
        openNewTab: string;
        zoomPoster: string;
        pagesUnit: string;
        koreanDocumentLabel: string;
        pdfFallbackNote: string;
        demoSectionKicker: string;
        demoPlaybackHint: string;
        zoomIn: string;
        zoomOut: string;
        zoomReset: string;
        closeModal: string;
        clickToEnlarge: string;
        officialTitleLabel: string;
        problemKicker: string;
        problemTitle: string;
        contributionsKicker: string;
        contributionsTitle: string;
        teamResearchTitle: string;
        personalRoleTitle: string;
        userResearchKicker: string;
        userResearchTitle: string;
        researchCohortNote: string;
        technicalKicker: string;
        technicalTitle: string;
        pipelineFlowLabel: string;
        differentiationLabel: string;
        evaluationKicker: string;
        evaluationTitle: string;
        evaluationDisclaimerTitle: string;
        evaluationQuantitativeLabel: string;
        evaluationQualitativeLabel: string;
        evaluationCriterionCol: string;
        honorsKicker: string;
        honorsTitle: string;
        honorHostLabel: string;
        honorHighlightLabel: string;
        honorTypeLabel: string;
        mediaKicker: string;
        mediaTitle: string;
        mediaSubtitle: string;
        mediaViewOnInstagram: string;
        mediaSourceLabel: string;
        mediaFallbackNote: string;
        mediaKoreanNote: string;
        mediaReelLabel: string;
        publicationKicker: string;
        publicationTitle: string;
        publicationBookLabel: string;
        publicationProjectLabel: string;
        publicationAwardLabel: string;
        publicationLocationLabel: string;
        publicationPrevPage: string;
        publicationNextPage: string;
        publicationPageIndicator: string;
        publicationPrintedPages: string;
        publicationOriginalPdfPage: string;
        publicationFullscreen: string;
        publicationExitFullscreen: string;
        publicationLoadingPage: string;
        publicationSpreadHint: string;
        reflectionKicker: string;
        reflectionTitle: string;
        viewProjectLink: string;
      };
    };
    research: {
      title: string;
      subtitle: string;
      disclaimerBox: string;
      allStatus: string;
      detail: {
        backToList: string;
        summaryTitle: string;
        focusAreasTitle: string;
        statusLabel: string;
        typeLabel: string;
        typeValue: string;
        noticeTitle: string;
        noticeBody: string;
        notFoundTitle: string;
        notFoundDesc: string;
      };
    };
    experiences: {
      title: string;
      subtitle: string;
      selectedNotice: string;
      sections: {
        selected: string;
        global: string;
        scholarships: string;
        honors: string;
        languages: string;
      };
      languageNote: string;
    };
    archive: {
      title: string;
      subtitle: string;
      searchPlaceholder: string;
      allCategories: string;
      allYears: string;
      undatedLabel: string;
      countLabel: string;
      emptyState: string;
      resetFilters: string;
      categories: {
        project: string;
        academic: string;
        experience: string;
        honor: string;
        research: string;
      };
      openItem: string;
    };
    contact: {
      title: string;
      subtitle: string;
      directTitle: string;
      emailLabel: string;
      sendEmail: string;
      copyEmail: string;
      copied: string;
      emailNote: string;
      documentsTitle: string;
      introDocTitle: string;
      introDocDesc: string;
      introDocCta: string;
      cvButton: string;
      linksTitle: string;
      pendingLinksNote: string;
    };
    notFound: {
      code: string;
      title: string;
      description: string;
      backHome: string;
    };
  };
}
