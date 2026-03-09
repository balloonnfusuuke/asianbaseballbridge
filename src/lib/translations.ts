export type Language = 'en' | 'ja';

export const translations = {
  en: {
    dashboard: {
      stats: {
        totalPlayers: "Total Players",
        negotiating: "Negotiating",
        signed: "Signed",
        watchlist: "Watchlist"
      },
      sections: {
        topProspects: "Top Prospects",
        recentActivity: "Recent Activity",
        negotiations: "Active Negotiations"
      },
      activity: {
        newReport: "New scouting report added for",
        offerSent: "Contract offer sent to",
        visaUpdate: "Visa status updated for",
        signed: "Official contract signed by",
        viewAll: "View All Activity"
      }
    },
    settings: {
      title: "Settings",
      general: {
        title: "General",
        language: "Language",
        currency: "Currency",
        theme: "Theme"
      },
      scouting: {
        title: "Scouting Preferences",
        regions: "Target Regions",
        minRating: "Minimum Rating Alert",
        autoReport: "Auto-generate Reports",
        autoReportDesc: "Automatically generate AI reports for new prospects"
      },
      notifications: {
        title: "Notifications",
        email: "Email Notifications",
        push: "Push Notifications",
        reports: "New Reports",
        contract: "Contract Updates"
      },
      account: {
        title: "Account",
        name: "Name",
        email: "Email",
        team: "Team",
        role: "Role"
      },
      save: "Save Changes",
      messages: {
        saveSuccess: "Settings saved successfully!"
      }
    },
    sidebar: {
      dashboard: "Dashboard",
      players: "Players",
      analytics: "Analytics",
      settings: "Settings",
      role: "Head Scout",
      signOut: "Sign Out"
    },
    header: {
      search: "Search players..."
    },
    player: {
      topProspect: "Top Prospect",
      position: "Position",
      age: "Age",
      metrics: {
        era: "ERA",
        whip: "WHIP",
        k9: "K/9",
        bb9: "BB/9"
      }
    },
    jIndy: {
      title: "J-Indy Equivalent Score",
      grade: "A-Grade",
      description: "Projected to be a top-rotation starter in Kansai Independent League immediately."
    },
    radar: {
      title: "Performance Metrics",
      vsAvg: "vs League Avg",
      description: "Key performance indicators for"
    },
    playersList: {
      title: "Player Database",
      columns: {
        name: "Name",
        position: "Position",
        team: "Team",
        country: "Country",
        age: "Age",
        status: "Status",
        action: "Action",
        rating: "Rating"
      },
      filters: {
        all: "All Players",
        pitchers: "Pitchers",
        hitters: "Hitters",
        filter: "Filter"
      },
      status: {
        scouting: "Scouting",
        negotiating: "Negotiating",
        signed: "Signed",
        rejected: "Rejected"
      }
    },
    analytics: {
      title: "Regional Analytics",
      distribution: "Player Distribution by Country",
      distributionDesc: "Active scouting targets by region",
      velocity: "Avg Fastball Velocity by Region (km/h)",
      velocityDesc: "Comparative average fastball velocity",
      pipeline: "Recruitment Pipeline Status"
    },
    management: {
      title: "Team Management",
      addPlayer: "Add New Player",
      pipeline: "Recruitment Pipeline",
      pipelineTitle: "Recruitment Pipeline",
      pipelineSubtitle: "Track and manage player acquisition from scouting to arrival.",
      activeNegotiations: "Active Negotiations",
      columns: {
        name: "Player",
        stats: "Key Stats",
        stage: "Current Stage",
        lastUpdate: "Last Update",
        actions: "Actions"
      },
      table: {
        player: "Player",
        status: "Status",
        keyStats: "Key Stats",
        actions: "Actions"
      },
      stages: {
        scouting: "Scouting",
        negotiation: "Negotiation",
        visa: "Visa Application",
        flight: "Flight Booking",
        arrival: "Arrival & Onboarding"
      },
      actions: {
        viewDetails: "View Details",
        advance: "Advance Stage",
        reject: "Reject"
      },
      messages: {
        movedTo: "Moved to",
        moveError: "Failed to move player",
        addSuccess: "Player added successfully!",
        addError: "Failed to add player",
        noVideo: "No video available",
        visa: "Visa",
        flight: "Flight"
      }
    },
    addPlayer: {
      title: "Register New Player",
      editTitle: "Edit Player",
      fields: {
        name: "Full Name",
        country: "Country",
        team: "Current Team",
        position: "Position",
        age: "Age",
        notes: "Scouting Notes"
      },
      stats: {
        title: "Performance Stats",
        type: "Player Type",
        pitcher: "Pitcher",
        batter: "Batter",
        era: "ERA",
        whip: "WHIP",
        k9: "K/9",
        bb9: "BB/9",
        avg: "AVG",
        hr: "HR",
        rbi: "RBI",
        ops: "OPS"
      },
      submit: "Register Player",
      cancel: "Cancel"
    },
    logisticsDetail: {
      visa: {
        title: "Visa Application Details",
        passportNumber: "Passport Number",
        expiryDate: "Passport Expiry",
        applicationDate: "Application Date",
        status: "Application Status",
        documents: "Required Documents",
        upload: "Upload Document",
        processing: "Processing at Embassy",
        updated: "Updated",
        uploaded: "Uploaded"
      },
      flight: {
        title: "Flight Arrangements",
        flightNumber: "Flight Number",
        airline: "Airline",
        departure: "Departure Time",
        arrival: "Arrival Time",
        bookingRef: "Booking Reference",
        confirmed: "Confirmed"
      },
      save: "Save Details",
      close: "Close"
    },
    logistics: {
      title: "Asian Logistics Tracker",
      status: {
        completed: "Completed successfully",
        current: "In progress - Action required",
        upcoming: "Pending previous steps"
      }
    },
    report: {
      title: "AI Scouting Analysis"
    },
    playerProfile: {
      tabs: {
        overview: "Overview",
        contract: "Contract",
        documents: "Documents",
        schedule: "Schedule"
      },
      video: {
        title: "Video Analysis"
      },
      physical: {
        title: "Physical Metrics",
        height: "Height",
        weight: "Weight",
        dash50: "50m Dash",
        farThrow: "Long Toss",
        grip: "Grip Strength"
      },
      bio: {
        title: "Bio & History",
        history: "Career History",
        injuries: "Injury History",
        awards: "Awards & Achievements"
      },
      messages: {
        deleteConfirm: "Are you sure you want to delete this player?",
        deleteSuccess: "Player deleted successfully",
        deleteError: "Failed to delete player",
        updateSuccess: "Player updated successfully",
        updateError: "Failed to update player",
        freeAgent: "Free Agent",
        noOffers: "No offers recorded yet.",
        completed: "Completed",
        upcoming: "Upcoming event"
      }
    },
    contract: {
      status: {
        title: "Contract Status",
        signed: "SIGNED",
        pending: "PENDING",
        team: "Team Approval",
        player: "Player Acceptance",
        approved: "Approved",
        pendingApproval: "Pending Approval",
        accepted: "Accepted",
        pendingAcceptance: "Pending Acceptance"
      },
      actions: {
        approveTeam: "Approve Contract",
        approvePlayer: "Accept Offer"
      },
      history: "Offer History",
      agent: {
        title: "Agent Information"
      }
    },
    documents: {
      types: {
        passport: "Passport",
        visaApp: "Visa Application",
        medical: "Medical Report",
        photo: "ID Photo"
      },
      status: {
        valid: "Valid",
        expired: "Expired",
        missing: "Missing"
      }
    },
    login: {
      welcome: "Welcome",
      teamPortal: "Team Portal",
      selectPlayer: "Select Player Profile",
      signIn: "Sign In",
      createAccount: "Create Account",
      selectPortal: "Select your portal to continue",
      accessDashboard: "Access the scouting dashboard",
      chooseDemo: "Choose a demo account",
      enterCredentials: "Enter your credentials",
      joinPlatform: "Join the platform",
      teamStaff: "Team Staff",
      teamStaffDesc: "Scouts, GM, Management",
      player: "Player",
      playerDesc: "Athletes, Agents",
      signInEmail: "Sign in with Email",
      tryDemo: "Or try demo",
      back: "Back",
      fullName: "Full Name",
      email: "Email",
      password: "Password",
      createAccountLink: "Create an account",
      alreadyHaveAccount: "Already have an account?",
      authFailed: "Authentication failed",
      firebaseError: "Firebase is not configured. Please check your environment variables."
    },
    playerDashboard: {
      portal: "Player Portal",
      hello: "Hello",
      status: "Status",
      updateMessage: "Here's the latest update on your transfer process.",
      contractOffer: "Contract Offer",
      accepted: "Accepted",
      actionRequired: "Action Required",
      latestOffer: "Latest offer from",
      annualSalary: "Annual Salary",
      duration: "Duration",
      years: "Years",
      reviewSign: "Review & Sign",
      visaStatus: "Visa Status",
      inProgress: "In Progress",
      estimated: "Estimated",
      weeks: "weeks",
      requiredDocs: "Required Documents",
      manageDocs: "Manage Documents",
      travel: "Travel",
      flightTo: "Flight to",
      viewItinerary: "View Itinerary",
      flightBookingMsg: "Flight booking will be available after visa approval.",
      timeline: "Onboarding Timeline",
      completed: "Completed",
      upcoming: "Upcoming",
      documents: {
        passport: "Passport",
        applicationForm: "Application Form"
      },
      tabs: {
        myStatus: "My Status",
        findTeams: "Find Teams"
      },
      findTeams: {
        title: "Available Teams",
        description: "Browse teams looking for players and send your profile.",
        searchPlaceholder: "Search teams by name or league...",
        sendOffer: "Send Offer",
        offerSent: "Offer Sent",
        league: "League",
        needs: "Looking for",
        salary: "Avg. Salary",
        location: "Location"
      }
    }
  },
  ja: {
    login: {
      welcome: "ようこそ",
      teamPortal: "チームポータル",
      selectPlayer: "選手プロフィール選択",
      signIn: "サインイン",
      createAccount: "アカウント作成",
      selectPortal: "ポータルを選択してください",
      accessDashboard: "スカウティングダッシュボードへアクセス",
      chooseDemo: "デモアカウントを選択",
      enterCredentials: "認証情報を入力してください",
      joinPlatform: "プラットフォームに参加する",
      teamStaff: "チームスタッフ",
      teamStaffDesc: "スカウト、GM、管理部門",
      player: "選手",
      playerDesc: "アスリート、代理人",
      signInEmail: "メールでサインイン",
      tryDemo: "デモを試す",
      back: "戻る",
      fullName: "氏名",
      email: "メールアドレス",
      password: "パスワード",
      createAccountLink: "アカウントを作成",
      alreadyHaveAccount: "すでにアカウントをお持ちですか？",
      authFailed: "認証に失敗しました",
      firebaseError: "Firebaseが設定されていません。環境変数を確認してください。"
    },
    playerDashboard: {
      portal: "選手ポータル",
      hello: "こんにちは",
      status: "ステータス",
      updateMessage: "移籍プロセスの最新状況です。",
      contractOffer: "契約オファー",
      accepted: "受諾済み",
      actionRequired: "要対応",
      latestOffer: "最新のオファー:",
      annualSalary: "年俸",
      duration: "契約期間",
      years: "年",
      reviewSign: "確認して署名",
      visaStatus: "ビザステータス",
      inProgress: "申請中",
      estimated: "完了予定",
      weeks: "週間",
      requiredDocs: "必要書類",
      manageDocs: "書類を管理",
      travel: "渡航情報",
      flightTo: "フライト:",
      viewItinerary: "旅程を確認",
      flightBookingMsg: "ビザ承認後にフライト予約が可能になります。",
      timeline: "オンボーディング・タイムライン",
      completed: "完了",
      upcoming: "予定",
      documents: {
        passport: "パスポート",
        applicationForm: "申請書"
      },
      tabs: {
        myStatus: "マイステータス",
        findTeams: "チームを探す"
      },
      findTeams: {
        title: "募集中のチーム",
        description: "選手を探しているチームを閲覧し、プロフィールを送信します。",
        searchPlaceholder: "チーム名やリーグで検索...",
        sendOffer: "オファーを送信",
        offerSent: "送信済み",
        league: "リーグ",
        needs: "募集ポジション",
        salary: "平均年俸",
        location: "本拠地"
      }
    },
    dashboard: {
      stats: {
        totalPlayers: "全登録選手",
        negotiating: "交渉中",
        signed: "契約済",
        watchlist: "ウォッチリスト"
      },
      sections: {
        topProspects: "注目選手 (Top Prospects)",
        recentActivity: "最近のアクティビティ",
        negotiations: "進行中の交渉"
      },
      activity: {
        newReport: "スカウティングレポート追加:",
        offerSent: "契約オファー提示:",
        visaUpdate: "ビザステータス更新:",
        signed: "契約締結:",
        viewAll: "すべてのアクティビティを表示"
      }
    },
    settings: {
      title: "設定",
      general: {
        title: "一般設定",
        language: "言語",
        currency: "通貨",
        theme: "テーマ"
      },
      scouting: {
        title: "スカウティング設定",
        regions: "重点スカウト地域",
        minRating: "最低評価アラート",
        autoReport: "レポート自動生成",
        autoReportDesc: "新規候補選手のAIレポートを自動生成する"
      },
      notifications: {
        title: "通知設定",
        email: "メール通知",
        push: "プッシュ通知",
        reports: "新着レポート",
        contract: "契約更新情報"
      },
      account: {
        title: "アカウント",
        name: "氏名",
        email: "メールアドレス",
        team: "所属球団",
        role: "役職"
      },
      save: "変更を保存",
      messages: {
        saveSuccess: "設定を保存しました！"
      }
    },
    sidebar: {
      dashboard: "ダッシュボード",
      players: "選手一覧",
      analytics: "分析",
      settings: "設定",
      role: "ヘッドスカウト",
      signOut: "サインアウト"
    },
    header: {
      search: "選手を検索..."
    },
    player: {
      topProspect: "最重要候補",
      position: "ポジション",
      age: "年齢",
      metrics: {
        era: "防御率",
        whip: "WHIP",
        k9: "奪三振率",
        bb9: "与四球率"
      }
    },
    jIndy: {
      title: "独立リーグ換算スコア",
      grade: "A評価",
      description: "関西独立リーグで即戦力のローテーション投手として活躍が見込まれます。"
    },
    radar: {
      title: "パフォーマンス指標",
      vsAvg: "vs リーグ平均",
      description: "主要パフォーマンス指標: "
    },
    playersList: {
      title: "選手データベース",
      columns: {
        name: "氏名",
        position: "ポジション",
        team: "所属球団",
        country: "国・地域",
        age: "年齢",
        status: "ステータス",
        action: "操作",
        rating: "評価"
      },
      filters: {
        all: "全選手",
        pitchers: "投手",
        hitters: "野手",
        filter: "絞り込み"
      },
      status: {
        scouting: "スカウティング中",
        negotiating: "交渉中",
        signed: "契約済",
        rejected: "見送り"
      }
    },
    analytics: {
      title: "地域別分析",
      distribution: "国別選手分布",
      distributionDesc: "地域別のアクティブなスカウト対象",
      velocity: "地域別平均球速 (km/h)",
      velocityDesc: "平均ストレート球速の比較",
      pipeline: "採用パイプライン状況"
    },
    management: {
      title: "チーム管理",
      addPlayer: "新規選手登録",
      pipeline: "採用パイプライン",
      pipelineTitle: "採用パイプライン",
      pipelineSubtitle: "スカウトから入団までのプロセス管理",
      activeNegotiations: "交渉中の選手",
      columns: {
        name: "選手名",
        stats: "主要成績",
        stage: "現在ステージ",
        lastUpdate: "最終更新",
        actions: "操作"
      },
      table: {
        player: "選手名",
        status: "ステータス",
        keyStats: "主要成績",
        actions: "操作"
      },
      stages: {
        scouting: "スカウティング",
        negotiation: "交渉中",
        visa: "ビザ申請",
        flight: "航空券手配",
        arrival: "入団・合流"
      },
      actions: {
        viewDetails: "詳細確認",
        advance: "次へ進める",
        reject: "見送り"
      },
      messages: {
        movedTo: "移動しました:",
        moveError: "選手の移動に失敗しました",
        addSuccess: "選手を登録しました！",
        addError: "選手の登録に失敗しました",
        noVideo: "ビデオはありません",
        visa: "ビザ",
        flight: "航空券"
      }
    },
    addPlayer: {
      title: "新規選手登録",
      editTitle: "選手情報編集",
      fields: {
        name: "氏名",
        country: "国・地域",
        team: "所属球団",
        position: "ポジション",
        age: "年齢",
        notes: "スカウトメモ"
      },
      stats: {
        title: "成績データ",
        type: "選手タイプ",
        pitcher: "投手",
        batter: "野手",
        era: "防御率",
        whip: "WHIP",
        k9: "奪三振率",
        bb9: "与四球率",
        avg: "打率",
        hr: "本塁打",
        rbi: "打点",
        ops: "OPS"
      },
      submit: "登録する",
      cancel: "キャンセル"
    },
    logisticsDetail: {
      visa: {
        title: "ビザ申請詳細",
        passportNumber: "パスポート番号",
        expiryDate: "有効期限",
        applicationDate: "申請日",
        status: "申請ステータス",
        documents: "必要書類",
        upload: "書類アップロード",
        processing: "大使館で審査中",
        updated: "更新",
        uploaded: "アップロード済"
      },
      flight: {
        title: "航空券手配詳細",
        flightNumber: "便名",
        airline: "航空会社",
        departure: "出発日時",
        arrival: "到着日時",
        bookingRef: "予約番号",
        confirmed: "予約確定"
      },
      save: "詳細を保存",
      close: "閉じる"
    },
    logistics: {
      title: "移籍ロジスティクス",
      status: {
        completed: "完了",
        current: "進行中 - 対応が必要",
        upcoming: "待機中"
      }
    },
    report: {
      title: "AIスカウティング分析"
    },
    playerProfile: {
      tabs: {
        overview: "概要",
        contract: "契約",
        documents: "書類",
        schedule: "スケジュール"
      },
      video: {
        title: "ビデオ分析"
      },
      physical: {
        title: "身体測定データ",
        height: "身長",
        weight: "体重",
        dash50: "50m走",
        farThrow: "遠投",
        grip: "握力"
      },
      bio: {
        title: "経歴・プロフィール",
        history: "所属履歴",
        injuries: "怪我の履歴",
        awards: "受賞歴"
      },
      messages: {
        deleteConfirm: "この選手を削除してもよろしいですか？",
        deleteSuccess: "選手を削除しました",
        deleteError: "選手の削除に失敗しました",
        updateSuccess: "選手情報を更新しました",
        updateError: "選手情報の更新に失敗しました",
        freeAgent: "フリーエージェント",
        noOffers: "まだオファーの記録はありません。",
        completed: "完了",
        upcoming: "今後の予定"
      }
    },
    contract: {
      status: {
        title: "契約ステータス",
        signed: "契約締結済",
        pending: "保留中",
        team: "球団承認",
        player: "選手合意",
        approved: "承認済",
        pendingApproval: "承認待ち",
        accepted: "受諾済",
        pendingAcceptance: "受諾待ち"
      },
      actions: {
        approveTeam: "契約を承認",
        approvePlayer: "オファーを受諾"
      },
      history: "提示履歴",
      agent: {
        title: "代理人情報"
      }
    },
    documents: {
      types: {
        passport: "パスポート",
        visaApp: "ビザ申請書",
        medical: "健康診断書",
        photo: "証明写真"
      },
      status: {
        valid: "有効",
        expired: "期限切れ",
        missing: "未提出"
      }
    }
  }
};
