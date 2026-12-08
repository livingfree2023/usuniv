// =========================================================================
// 1. 全美高校统一基础地理与信息主库 (UNIFIED UNIVERSITY MASTER REGISTRY)
// =========================================================================
const UNI_MASTER = {
    mit: { nameCn: "麻省理工学院", shortEn: "MIT", fullEn: "Massachusetts Institute of Technology", city: "Cambridge", state: "MA", type: "私立", lat: 42.3601, lng: -71.0942, url: "https://www.mit.edu" },
    princeton: { nameCn: "普林斯顿大学", shortEn: "Princeton", fullEn: "Princeton University", city: "Princeton", state: "NJ", type: "私立", lat: 40.3431, lng: -74.6551, url: "https://www.princeton.edu" },
    harvard: { nameCn: "哈佛大学", shortEn: "Harvard", fullEn: "Harvard University", city: "Cambridge", state: "MA", type: "私立", lat: 42.3770, lng: -71.1167, url: "https://www.harvard.edu" },
    yale: { nameCn: "耶鲁大学", shortEn: "Yale", fullEn: "Yale University", city: "New Haven", state: "CT", type: "私立", lat: 41.3163, lng: -72.9223, url: "https://www.yale.edu" },
    caltech: { nameCn: "加州理工学院", shortEn: "Caltech", fullEn: "California Institute of Technology", city: "Pasadena", state: "CA", type: "私立", lat: 34.1377, lng: -118.1253, url: "https://www.caltech.edu" },
    stanford: { nameCn: "斯坦福大学", shortEn: "Stanford", fullEn: "Stanford University", city: "Stanford", state: "CA", type: "私立", lat: 37.4275, lng: -122.1697, url: "https://www.stanford.edu" },
    upenn: { nameCn: "宾夕法尼亚大学", shortEn: "UPenn", fullEn: "University of Pennsylvania", city: "Philadelphia", state: "PA", type: "私立", lat: 39.9522, lng: -75.1932, url: "https://www.upenn.edu" },
    duke: { nameCn: "杜克大学", shortEn: "Duke", fullEn: "Duke University", city: "Durham", state: "NC", type: "私立", lat: 36.0014, lng: -78.9382, url: "https://www.duke.edu" },
    uchicago: { nameCn: "芝加哥大学", shortEn: "UChicago", fullEn: "University of Chicago", city: "Chicago", state: "IL", type: "私立", lat: 41.7886, lng: -87.5987, url: "https://www.uchicago.edu" },
    jhu: { nameCn: "约翰斯·霍普金斯大学", shortEn: "JHU", fullEn: "Johns Hopkins University", city: "Baltimore", state: "MD", type: "私立", lat: 39.3299, lng: -76.6205, url: "https://www.jhu.edu" },
    northwestern: { nameCn: "西北大学", shortEn: "Northwestern", fullEn: "Northwestern University", city: "Evanston", state: "IL", type: "私立", lat: 42.0565, lng: -87.6753, url: "https://www.northwestern.edu" },
    columbia: { nameCn: "哥伦比亚大学", shortEn: "Columbia", fullEn: "Columbia University", city: "New York", state: "NY", type: "私立", lat: 40.8075, lng: -73.9626, url: "https://www.columbia.edu" },
    dartmouth: { nameCn: "达特茅斯学院", shortEn: "Dartmouth", fullEn: "Dartmouth College", city: "Hanover", state: "NH", type: "私立", lat: 43.7044, lng: -72.2887, url: "https://home.dartmouth.edu" },
    cmu: { nameCn: "卡内基梅隆大学", shortEn: "CMU", fullEn: "Carnegie Mellon University", city: "Pittsburgh", state: "PA", type: "私立", lat: 40.4432, lng: -79.9428, url: "https://www.cmu.edu" },
    cornell: { nameCn: "康奈尔大学", shortEn: "Cornell", fullEn: "Cornell University", city: "Ithaca", state: "NY", type: "私立", lat: 42.4534, lng: -76.4735, url: "https://www.cornell.edu" },
    brown: { nameCn: "布朗大学", shortEn: "Brown", fullEn: "Brown University", city: "Providence", state: "RI", type: "私立", lat: 41.8268, lng: -71.4025, url: "https://www.brown.edu" },
    rice: { nameCn: "莱斯大学", shortEn: "Rice", fullEn: "Rice University", city: "Houston", state: "TX", type: "私立", lat: 29.7174, lng: -95.4018, url: "https://www.rice.edu" },
    vanderbilt: { nameCn: "范德堡大学", shortEn: "Vanderbilt", fullEn: "Vanderbilt University", city: "Nashville", state: "TN", type: "私立", lat: 36.1447, lng: -86.8027, url: "https://www.vanderbilt.edu" },
    washu: { nameCn: "圣路易斯华盛顿大学", shortEn: "WashU", fullEn: "Washington University in St. Louis", city: "St. Louis", state: "MO", type: "私立", lat: 38.6488, lng: -90.3108, url: "https://wustl.edu" },
    ucb: { nameCn: "加州大学伯克利分校", shortEn: "UC Berkeley", fullEn: "University of California, Berkeley", city: "Berkeley", state: "CA", type: "公立", lat: 37.8719, lng: -122.2585, url: "https://www.berkeley.edu" },
    ucla: { nameCn: "加州大学洛杉矶分校", shortEn: "UCLA", fullEn: "University of California, Los Angeles", city: "Los Angeles", state: "CA", type: "公立", lat: 34.0689, lng: -118.4452, url: "https://www.ucla.edu" },
    notredame: { nameCn: "圣母大学", shortEn: "Notre Dame", fullEn: "University of Notre Dame", city: "Notre Dame", state: "IN", type: "私立", lat: 41.7056, lng: -86.2353, url: "https://www.nd.edu" },
    emory: { nameCn: "埃默里大学", shortEn: "Emory", fullEn: "Emory University", city: "Atlanta", state: "GA", type: "私立", lat: 33.7925, lng: -84.3240, url: "https://www.emory.edu" },
    georgetown: { nameCn: "乔治城大学", shortEn: "Georgetown", fullEn: "Georgetown University", city: "Washington", state: "D.C.", type: "私立", lat: 38.9076, lng: -77.0723, url: "https://www.georgetown.edu" },
    umich: { nameCn: "密歇根大学安娜堡分校", shortEn: "UMich", fullEn: "University of Michigan-Ann Arbor", city: "Ann Arbor", state: "MI", type: "公立", lat: 42.2780, lng: -83.7382, url: "https://umich.edu" },
    uva: { nameCn: "弗吉尼亚大学", shortEn: "UVA", fullEn: "University of Virginia", city: "Charlottesville", state: "VA", type: "公立", lat: 38.0336, lng: -78.5080, url: "https://www.virginia.edu" },
    unc: { nameCn: "北卡罗来纳大学教堂山分校", shortEn: "UNC", fullEn: "University of North Carolina at Chapel Hill", city: "Chapel Hill", state: "NC", type: "公立", lat: 35.9049, lng: -79.0469, url: "https://www.unc.edu" },
    usc: { nameCn: "南加州大学", shortEn: "USC", fullEn: "University of Southern California", city: "Los Angeles", state: "CA", type: "私立", lat: 34.0224, lng: -118.2851, url: "https://www.usc.edu" },
    gatech: { nameCn: "佐治亚理工学院", shortEn: "Georgia Tech", fullEn: "Georgia Institute of Technology", city: "Atlanta", state: "GA", type: "公立", lat: 33.7756, lng: -84.3963, url: "https://www.gatech.edu" },
    ucsd: { nameCn: "加州大学圣地亚哥分校", shortEn: "UCSD", fullEn: "University of California, San Diego", city: "La Jolla", state: "CA", type: "公立", lat: 32.8801, lng: -117.2340, url: "https://ucsd.edu" },
    bc: { nameCn: "波士顿学院", shortEn: "BC", fullEn: "Boston College", city: "Chestnut Hill", state: "MA", type: "私立", lat: 42.3355, lng: -71.1685, url: "https://www.bc.edu" },
    nyu: { nameCn: "纽约大学", shortEn: "NYU", fullEn: "New York University", city: "New York", state: "NY", type: "私立", lat: 40.7295, lng: -73.9965, url: "https://www.nyu.edu" },
    tufts: { nameCn: "塔夫茨大学", shortEn: "Tufts", fullEn: "Tufts University", city: "Medford", state: "MA", type: "私立", lat: 42.4085, lng: -71.1183, url: "https://www.tufts.edu" },
    bu: { nameCn: "波士顿大学", shortEn: "BU", fullEn: "Boston University", city: "Boston", state: "MA", type: "私立", lat: 42.3505, lng: -71.1054, url: "https://www.bu.edu" },
    ucdavis: { nameCn: "加州大学戴维斯分校", shortEn: "UC Davis", fullEn: "University of California, Davis", city: "Davis", state: "CA", type: "公立", lat: 38.5382, lng: -121.7617, url: "https://www.ucdavis.edu" },
    uci: { nameCn: "加州大学尔湾分校", shortEn: "UC Irvine", fullEn: "University of California, Irvine", city: "Irvine", state: "CA", type: "公立", lat: 33.6405, lng: -117.8443, url: "https://uci.edu" },
    uf: { nameCn: "佛罗里达大学", shortEn: "UF", fullEn: "University of Florida", city: "Gainesville", state: "FL", type: "公立", lat: 29.6436, lng: -82.3549, url: "https://www.ufl.edu" },
    uiuc: { nameCn: "伊利诺伊大学厄巴纳-香槟分校", shortEn: "UIUC", fullEn: "University of Illinois Urbana-Champaign", city: "Champaign", state: "IL", type: "公立", lat: 40.1020, lng: -88.2272, url: "https://illinois.edu" },
    utaustin: { nameCn: "德克萨斯大学奥斯汀分校", shortEn: "UT Austin", fullEn: "University of Texas at Austin", city: "Austin", state: "TX", type: "公立", lat: 30.2849, lng: -97.7341, url: "https://www.utexas.edu" },
    wisc: { nameCn: "威斯康星大学麦迪逊分校", shortEn: "UW-Madison", fullEn: "University of Wisconsin-Madison", city: "Madison", state: "WI", type: "公立", lat: 43.0766, lng: -89.4125, url: "https://www.wisc.edu" },
    wakeforest: { nameCn: "维克森林大学", shortEn: "Wake Forest", fullEn: "Wake Forest University", city: "Winston-Salem", state: "NC", type: "私立", lat: 36.1335, lng: -80.2770, url: "https://www.wfu.edu" },
    neu: { nameCn: "东北大学", shortEn: "NEU", fullEn: "Northeastern University", city: "Boston", state: "MA", type: "私立", lat: 42.3398, lng: -71.0892, url: "https://www.northeastern.edu" },
    villanova: { nameCn: "维拉诺瓦大学", shortEn: "Villanova", fullEn: "Villanova University", city: "Villanova", state: "PA", type: "私立", lat: 40.0369, lng: -75.3426, url: "https://www.villanova.edu" },
    cwru: { nameCn: "凯斯西储大学", shortEn: "CWRU", fullEn: "Case Western Reserve University", city: "Cleveland", state: "OH", type: "私立", lat: 41.5043, lng: -81.6084, url: "https://case.edu" },
    lehigh: { nameCn: "理海大学", shortEn: "Lehigh", fullEn: "Lehigh University", city: "Bethlehem", state: "PA", type: "私立", lat: 40.6054, lng: -75.3773, url: "https://www2.lehigh.edu" },
    osu: { nameCn: "俄亥俄州立大学", shortEn: "OSU", fullEn: "Ohio State University", city: "Columbus", state: "OH", type: "公立", lat: 40.0067, lng: -83.0305, url: "https://www.osu.edu" },
    rutgers: { nameCn: "罗格斯大学新布朗斯维克分校", shortEn: "Rutgers", fullEn: "Rutgers University-New Brunswick", city: "New Brunswick", state: "NJ", type: "公立", lat: 40.5008, lng: -74.4474, url: "https://www.rutgers.edu" },
    ucsb: { nameCn: "加州大学圣塔芭芭拉分校", shortEn: "UCSB", fullEn: "University of California, Santa Barbara", city: "Santa Barbara", state: "CA", type: "公立", lat: 34.4140, lng: -119.8489, url: "https://www.ucsb.edu" },
    umd: { nameCn: "马里兰大学帕克分校", shortEn: "UMD", fullEn: "University of Maryland, College Park", city: "College Park", state: "MD", type: "公立", lat: 38.9869, lng: -76.9426, url: "https://umd.edu" },
    rochester: { nameCn: "罗切斯特大学", shortEn: "URochester", fullEn: "University of Rochester", city: "Rochester", state: "NY", type: "私立", lat: 43.1306, lng: -77.6260, url: "https://www.rochester.edu" },
    uw: { nameCn: "华盛顿大学", shortEn: "UW", fullEn: "University of Washington", city: "Seattle", state: "WA", type: "公立", lat: 47.6553, lng: -122.3035, url: "https://www.washington.edu" },
    uga: { nameCn: "佐治亚大学", shortEn: "UGA", fullEn: "University of Georgia", city: "Athens", state: "GA", type: "公立", lat: 33.9480, lng: -83.3773, url: "https://www.uga.edu" },
    vt: { nameCn: "弗吉尼亚理工大学", shortEn: "Virginia Tech", fullEn: "Virginia Polytechnic Institute and State University", city: "Blacksburg", state: "VA", type: "公立", lat: 37.2284, lng: -80.4234, url: "https://www.vt.edu" },
    wm: { nameCn: "威廉玛丽学院", shortEn: "William & Mary", fullEn: "College of William & Mary", city: "Williamsburg", state: "VA", type: "公立", lat: 37.2707, lng: -76.7075, url: "https://www.wm.edu" },
    psu: { nameCn: "宾夕法尼亚州立大学帕克分校", shortEn: "Penn State", fullEn: "Pennsylvania State University-University Park", city: "University Park", state: "PA", type: "公立", lat: 40.7982, lng: -77.8599, url: "https://www.psu.edu" },
    purdue: { nameCn: "普渡大学西拉法叶分校", shortEn: "Purdue", fullEn: "Purdue University-West Lafayette", city: "West Lafayette", state: "IN", type: "公立", lat: 40.4237, lng: -86.9212, url: "https://www.purdue.edu" },
    scu: { nameCn: "圣克拉拉大学", shortEn: "Santa Clara", fullEn: "Santa Clara University", city: "Santa Clara", state: "CA", type: "私立", lat: 37.3496, lng: -121.9390, url: "https://www.scu.edu" },
    umiami: { nameCn: "迈阿密大学", shortEn: "UMiami", fullEn: "University of Miami", city: "Coral Gables", state: "FL", type: "私立", lat: 25.7174, lng: -80.2781, url: "https://welcome.miami.edu" },
    brandeis: { nameCn: "布兰迪斯大学", shortEn: "Brandeis", fullEn: "Brandeis University", city: "Waltham", state: "MA", type: "私立", lat: 42.3654, lng: -71.2586, url: "https://www.brandeis.edu" },
    fsu: { nameCn: "佛罗里达州立大学", shortEn: "FSU", fullEn: "Florida State University", city: "Tallahassee", state: "FL", type: "公立", lat: 30.4419, lng: -84.2985, url: "https://www.fsu.edu" },
    gwu: { nameCn: "乔治华盛顿大学", shortEn: "GWU", fullEn: "George Washington University", city: "Washington", state: "D.C.", type: "私立", lat: 38.8997, lng: -77.0486, url: "https://www.gwu.edu" },
    stevens: { nameCn: "史蒂文斯理工学院", shortEn: "Stevens", fullEn: "Stevens Institute of Technology", city: "Hoboken", state: "NJ", type: "私立", lat: 40.7448, lng: -74.0256, url: "https://www.stevens.edu" },
    stonybrook: { nameCn: "纽约州立大学石溪分校", shortEn: "Stony Brook", fullEn: "Stony Brook University-SUNY", city: "Stony Brook", state: "NY", type: "公立", lat: 40.9124, lng: -73.1234, url: "https://www.stonybrook.edu" },
    tamu: { nameCn: "德克萨斯农工大学", shortEn: "TAMU", fullEn: "Texas A&M University", city: "College Station", state: "TX", type: "公立", lat: 30.6187, lng: -96.3365, url: "https://www.tamu.edu" },
    tulane: { nameCn: "杜兰大学", shortEn: "Tulane", fullEn: "Tulane University", city: "New Orleans", state: "LA", type: "私立", lat: 29.9407, lng: -90.1203, url: "https://tulane.edu" },
    umass: { nameCn: "马萨诸塞大学阿默斯特分校", shortEn: "UMass Amherst", fullEn: "University of Massachusetts Amherst", city: "Amherst", state: "MA", type: "公立", lat: 42.3868, lng: -72.5301, url: "https://www.umass.edu" },
    umn: { nameCn: "明尼苏达大学双城分校", shortEn: "UMN", fullEn: "University of Minnesota-Twin Cities", city: "Minneapolis", state: "MN", type: "公立", lat: 44.9740, lng: -93.2277, url: "https://twin-cities.umn.edu" },
    pitt: { nameCn: "匹兹堡大学", shortEn: "Pitt", fullEn: "University of Pittsburgh", city: "Pittsburgh", state: "PA", type: "公立", lat: 40.4444, lng: -79.9608, url: "https://www.pitt.edu" },
    msu: { nameCn: "密歇根州立大学", shortEn: "MSU", fullEn: "Michigan State University", city: "East Lansing", state: "MI", type: "公立", lat: 42.7018, lng: -84.4822, url: "https://msu.edu" },
    rpi: { nameCn: "伦斯勒理工学院", shortEn: "RPI", fullEn: "Rensselaer Polytechnic Institute", city: "Troy", state: "NY", type: "私立", lat: 42.7298, lng: -73.6789, url: "https://www.rpi.edu" },
    ucmerced: { nameCn: "加州大学默塞德分校", shortEn: "UC Merced", fullEn: "University of California, Merced", city: "Merced", state: "CA", type: "公立", lat: 37.3647, lng: -120.4241, url: "https://www.ucmerced.edu" },
    syracuse: { nameCn: "雪城大学", shortEn: "Syracuse", fullEn: "Syracuse University", city: "Syracuse", state: "NY", type: "私立", lat: 43.0392, lng: -76.1351, url: "https://www.syracuse.edu" },
    binghamton: { nameCn: "纽约州立大学宾汉姆顿分校", shortEn: "Binghamton", fullEn: "Binghamton University-SUNY", city: "Vestal", state: "NY", type: "公立", lat: 42.0894, lng: -75.9695, url: "https://www.binghamton.edu" },
    howard: { nameCn: "霍华德大学", shortEn: "Howard", fullEn: "Howard University", city: "Washington", state: "D.C.", type: "私立", lat: 38.9227, lng: -77.0194, url: "https://howard.edu" },
    iu: { nameCn: "印第安纳大学伯明顿分校", shortEn: "IU Bloomington", fullEn: "Indiana University Bloomington", city: "Bloomington", state: "IN", type: "公立", lat: 39.1754, lng: -86.5126, url: "https://bloomington.iu.edu" },
    ncsu: { nameCn: "北卡罗来纳州立大学", shortEn: "NC State", fullEn: "North Carolina State University", city: "Raleigh", state: "NC", type: "公立", lat: 35.7847, lng: -78.6821, url: "https://www.ncsu.edu" },
    rutgers_newark: { nameCn: "罗格斯大学纽瓦克分校", shortEn: "Rutgers-Newark", fullEn: "Rutgers University-Newark", city: "Newark", state: "NJ", type: "公立", lat: 40.7418, lng: -74.1743, url: "https://www.newark.rutgers.edu" },
    uconn: { nameCn: "康涅狄格大学", shortEn: "UConn", fullEn: "University of Connecticut", city: "Storrs", state: "CT", type: "公立", lat: 41.8077, lng: -72.2540, url: "https://uconn.edu" },
    wpi: { nameCn: "伍斯特理工学院", shortEn: "WPI", fullEn: "Worcester Polytechnic Institute", city: "Worcester", state: "MA", type: "私立", lat: 42.2746, lng: -71.8063, url: "https://www.wpi.edu" },
    clemson: { nameCn: "克莱姆森大学", shortEn: "Clemson", fullEn: "Clemson University", city: "Clemson", state: "SC", type: "公立", lat: 34.6768, lng: -82.8374, url: "https://www.clemson.edu" },
    mines: { nameCn: "科罗拉多矿业学院", shortEn: "Colorado Mines", fullEn: "Colorado School of Mines", city: "Golden", state: "CO", type: "公立", lat: 39.7510, lng: -105.2226, url: "https://www.mines.edu" },
    drexel: { nameCn: "德雷塞尔大学", shortEn: "Drexel", fullEn: "Drexel University", city: "Philadelphia", state: "PA", type: "私立", lat: 39.9566, lng: -75.1899, url: "https://drexel.edu" },
    pepperdine: { nameCn: "佩珀代因大学", shortEn: "Pepperdine", fullEn: "Pepperdine University", city: "Malibu", state: "CA", type: "私立", lat: 34.0416, lng: -118.7096, url: "https://www.pepperdine.edu" },
    ucr: { nameCn: "加州大学河滨分校", shortEn: "UCR", fullEn: "University of California, Riverside", city: "Riverside", state: "CA", type: "公立", lat: 33.9737, lng: -117.3281, url: "https://www.ucr.edu" },
    fordham: { nameCn: "福特汉姆大学", shortEn: "Fordham", fullEn: "Fordham University", city: "New York", state: "NY", type: "私立", lat: 40.8620, lng: -73.8857, url: "https://www.fordham.edu" },
    njit: { nameCn: "新泽西理工学院", shortEn: "NJIT", fullEn: "New Jersey Institute of Technology", city: "Newark", state: "NJ", type: "公立", lat: 40.7424, lng: -74.1784, url: "https://www.njit.edu" },
    smu: { nameCn: "南卫理公会大学", shortEn: "SMU", fullEn: "Southern Methodist University", city: "Dallas", state: "TX", type: "私立", lat: 32.8412, lng: -96.7845, url: "https://www.smu.edu" },
    buffalo: { nameCn: "纽约州立大学水牛城分校", shortEn: "UB", fullEn: "University at Buffalo-SUNY", city: "Buffalo", state: "NY", type: "公立", lat: 43.0008, lng: -78.7890, url: "https://www.buffalo.edu" },
    udel: { nameCn: "特拉华大学", shortEn: "UD", fullEn: "University of Delaware", city: "Newark", state: "DE", type: "公立", lat: 39.6780, lng: -75.7506, url: "https://www.udel.edu" },
    baylor: { nameCn: "贝勒大学", shortEn: "Baylor", fullEn: "Baylor University", city: "Waco", state: "TX", type: "私立", lat: 31.5497, lng: -97.1143, url: "https://www.baylor.edu" },
    gonzaga: { nameCn: "贡萨加大学", shortEn: "Gonzaga", fullEn: "Gonzaga University", city: "Spokane", state: "WA", type: "私立", lat: 47.6672, lng: -117.4024, url: "https://www.gonzaga.edu" },
    marquette: { nameCn: "马凯特大学", shortEn: "Marquette", fullEn: "Marquette University", city: "Milwaukee", state: "WI", type: "私立", lat: 43.0387, lng: -87.9298, url: "https://www.marquette.edu" },
    tcu: { nameCn: "德克萨斯基督教大学", shortEn: "TCU", fullEn: "Texas Christian University", city: "Fort Worth", state: "TX", type: "私立", lat: 32.7093, lng: -97.3628, url: "https://www.tcu.edu" },
    yeshiva: { nameCn: "叶史瓦大学", shortEn: "Yeshiva", fullEn: "Yeshiva University", city: "New York", state: "NY", type: "私立", lat: 40.8506, lng: -73.9293, url: "https://www.yu.edu" },
    american: { nameCn: "美利坚大学", shortEn: "American", fullEn: "American University", city: "Washington", state: "D.C.", type: "私立", lat: 38.9375, lng: -77.0868, url: "https://www.american.edu" },
    rit: { nameCn: "罗切斯特理工学院", shortEn: "RIT", fullEn: "Rochester Institute of Technology", city: "Rochester", state: "NY", type: "私立", lat: 43.0848, lng: -77.6715, url: "https://www.rit.edu" },
    rutgers_camden: { nameCn: "罗格斯大学卡姆登分校", shortEn: "Rutgers-Camden", fullEn: "Rutgers University-Camden", city: "Camden", state: "NJ", type: "公立", lat: 39.9482, lng: -75.1228, url: "https://camden.rutgers.edu" },
    uic: { nameCn: "伊利诺伊大学芝加哥分校", shortEn: "UIC", fullEn: "University of Illinois Chicago", city: "Chicago", state: "IL", type: "公立", lat: 41.8708, lng: -87.6505, url: "https://www.uic.edu" },
    mizzou: { nameCn: "密苏里大学", shortEn: "Mizzou", fullEn: "University of Missouri", city: "Columbia", state: "MO", type: "公立", lat: 38.9404, lng: -92.3277, url: "https://missouri.edu" },
    auburn: { nameCn: "奥本大学", shortEn: "Auburn", fullEn: "Auburn University", city: "Auburn", state: "AL", type: "公立", lat: 32.5934, lng: -85.4952, url: "https://www.auburn.edu" },
    chapman: { nameCn: "查普曼大学", shortEn: "Chapman", fullEn: "Chapman University", city: "Orange", state: "CA", type: "私立", lat: 33.7929, lng: -117.8515, url: "https://www.chapman.edu" },
    creighton: { nameCn: "克赖顿大学", shortEn: "Creighton", fullEn: "Creighton University", city: "Omaha", state: "NE", type: "私立", lat: 41.2647, lng: -95.9462, url: "https://www.creighton.edu" },
    elon: { nameCn: "伊隆大学", shortEn: "Elon", fullEn: "Elon University", city: "Elon", state: "NC", type: "私立", lat: 36.1032, lng: -79.5015, url: "https://www.elon.edu" },
    fiu: { nameCn: "佛罗里达国际大学", shortEn: "FIU", fullEn: "Florida International University", city: "Miami", state: "FL", type: "公立", lat: 25.7574, lng: -80.3733, url: "https://www.fiu.edu" },
    slu: { nameCn: "圣路易斯大学", shortEn: "SLU", fullEn: "Saint Louis University", city: "St. Louis", state: "MO", type: "私立", lat: 38.6368, lng: -90.2340, url: "https://www.slu.edu" },
    uiowa: { nameCn: "爱荷华大学", shortEn: "UIowa", fullEn: "University of Iowa", city: "Iowa City", state: "IA", type: "公立", lat: 41.6627, lng: -91.5549, url: "https://uiowa.edu" },
    usd: { nameCn: "圣地亚哥大学", shortEn: "USD", fullEn: "University of San Diego", city: "San Diego", state: "CA", type: "私立", lat: 32.7719, lng: -117.1882, url: "https://www.sandiego.edu" },
    usf: { nameCn: "南佛罗里达大学", shortEn: "USF", fullEn: "University of South Florida", city: "Tampa", state: "FL", type: "公立", lat: 28.0587, lng: -82.4139, url: "https://www.usf.edu" },

    // 额外法学院及本科专业特色院校
    alabama: { nameCn: "阿拉巴马大学", shortEn: "Alabama", fullEn: "University of Alabama", city: "Tuscaloosa", state: "AL", type: "公立", lat: 33.2140, lng: -87.5391, url: "https://www.ua.edu" },
    wlu: { nameCn: "华盛顿与李大学", shortEn: "Washington & Lee", fullEn: "Washington and Lee University", city: "Lexington", state: "VA", type: "私立", lat: 37.7867, lng: -79.4451, url: "https://www.wlu.edu" },
    asu: { nameCn: "亚利桑那州立大学", shortEn: "ASU", fullEn: "Arizona State University", city: "Tempe", state: "AZ", type: "公立", lat: 33.4242, lng: -111.9281, url: "https://www.asu.edu" },
    byu: { nameCn: "杨百翰大学", shortEn: "BYU", fullEn: "Brigham Young University", city: "Provo", state: "UT", type: "私立", lat: 40.2518, lng: -111.6493, url: "https://www.byu.edu" },
    gmu: { nameCn: "乔治梅森大学", shortEn: "George Mason", fullEn: "George Mason University", city: "Fairfax", state: "VA", type: "公立", lat: 38.8315, lng: -77.3117, url: "https://www.gmu.edu" },
    colorado: { nameCn: "科罗拉多大学博尔德分校", shortEn: "CU Boulder", fullEn: "University of Colorado Boulder", city: "Boulder", state: "CO", type: "公立", lat: 40.0076, lng: -105.2659, url: "https://www.colorado.edu" },
    temple: { nameCn: "天普大学", shortEn: "Temple", fullEn: "Temple University", city: "Philadelphia", state: "PA", type: "公立", lat: 39.9812, lng: -75.1554, url: "https://www.temple.edu" },
    brooklaw: { nameCn: "布鲁克林法学院", shortEn: "Brooklyn Law", fullEn: "Brooklyn Law School", city: "Brooklyn", state: "NY", type: "私立", lat: 40.6926, lng: -73.9901, url: "https://www.brooklaw.edu" },
    gsu: { nameCn: "佐治亚州立大学", shortEn: "Georgia State", fullEn: "Georgia State University", city: "Atlanta", state: "GA", type: "公立", lat: 33.7530, lng: -84.3863, url: "https://www.gsu.edu" },
    babson: { nameCn: "巴布森学院", shortEn: "Babson", fullEn: "Babson College", city: "Wellesley", state: "MA", type: "私立", lat: 42.2994, lng: -71.2656, url: "https://www.babson.edu" },
    arizona: { nameCn: "亚利桑那大学", shortEn: "UArizona", fullEn: "University of Arizona", city: "Tucson", state: "AZ", type: "公立", lat: 32.2319, lng: -110.9501, url: "https://www.arizona.edu" },
    utah: { nameCn: "犹他大学", shortEn: "U of Utah", fullEn: "University of Utah", city: "Salt Lake City", state: "UT", type: "公立", lat: 40.7649, lng: -111.8421, url: "https://www.utah.edu" },
    uthscsa: { nameCn: "德州大学圣安东尼奥健康科学中心", shortEn: "UT Health SA", fullEn: "UT Health San Antonio", city: "San Antonio", state: "TX", type: "公立", lat: 29.5078, lng: -98.5756, url: "https://www.uthscsa.edu" },
    uab: { nameCn: "阿拉巴马大学伯明翰分校", shortEn: "UAB", fullEn: "University of Alabama at Birmingham", city: "Birmingham", state: "AL", type: "公立", lat: 33.5021, lng: -86.8064, url: "https://www.uab.edu" }
};

// =========================================================================
// 2. 全部 8 大榜单数据配置（综合大学 Top 100 + 法学院 Top 50+ + 6 个本科专业大类）
// =========================================================================
const RANKING_BOARDS = {
    national: {
        key: "national",
        icon: "🏛️",
        label: "综合大学 Top 100",
        shortLabel: "综排",
        title: "2027 U.S. News 全美综合性大学排名（Top 100）",
        hasT14: false,
        has51to100: true,
        items: [
            { uid: "mit", rank: 1, prev: 2 },
            { uid: "princeton", rank: 2, prev: 1 },
            { uid: "harvard", rank: 3, prev: 3 },
            { uid: "yale", rank: 4, prev: 4 },
            { uid: "caltech", rank: 5, prev: 11 },
            { uid: "stanford", rank: 5, prev: 4 },
            { uid: "upenn", rank: 7, prev: 7 },
            { uid: "duke", rank: 8, prev: 7 },
            { uid: "uchicago", rank: 9, prev: 6 },
            { uid: "jhu", rank: 9, prev: 7 },
            { uid: "northwestern", rank: 9, prev: 7 },
            { uid: "columbia", rank: 12, prev: 15 },
            { uid: "dartmouth", rank: 12, prev: 13 },
            { uid: "cmu", rank: 14, prev: 20 },
            { uid: "cornell", rank: 14, prev: 12 },
            { uid: "brown", rank: 16, prev: 13 },
            { uid: "rice", rank: 16, prev: 17 },
            { uid: "vanderbilt", rank: 16, prev: 17 },
            { uid: "washu", rank: 16, prev: 20 },
            { uid: "ucb", rank: 20, prev: 15 },
            { uid: "ucla", rank: 20, prev: 17 },
            { uid: "notredame", rank: 20, prev: 20 },
            { uid: "emory", rank: 23, prev: 24 },
            { uid: "georgetown", rank: 23, prev: 24 },
            { uid: "umich", rank: 25, prev: 20 },
            { uid: "uva", rank: 26, prev: 26 },
            { uid: "unc", rank: 27, prev: 26 },
            { uid: "usc", rank: 27, prev: 28 },
            { uid: "gatech", rank: 29, prev: 32 },
            { uid: "ucsd", rank: 29, prev: 29 },
            { uid: "bc", rank: 31, prev: 36 },
            { uid: "nyu", rank: 31, prev: 32 },
            { uid: "tufts", rank: 31, prev: 36 },
            { uid: "bu", rank: 34, prev: 42 },
            { uid: "ucdavis", rank: 34, prev: 32 },
            { uid: "uci", rank: 34, prev: 32 },
            { uid: "uf", rank: 34, prev: 30 },
            { uid: "uiuc", rank: 34, prev: 36 },
            { uid: "utaustin", rank: 34, prev: 30 },
            { uid: "wisc", rank: 34, prev: 36 },
            { uid: "wakeforest", rank: 34, prev: 51 },
            { uid: "neu", rank: 42, prev: 46 },
            { uid: "villanova", rank: 42, prev: 57 },
            { uid: "cwru", rank: 44, prev: 51 },
            { uid: "lehigh", rank: 44, prev: 46 },
            { uid: "osu", rank: 44, prev: 41 },
            { uid: "rutgers", rank: 44, prev: 42 },
            { uid: "ucsb", rank: 44, prev: 40 },
            { uid: "umd", rank: 49, prev: 42 },
            { uid: "rochester", rank: 49, prev: 46 },
            { uid: "uw", rank: 49, prev: 42 },
            { uid: "uga", rank: 52, prev: 46 },
            { uid: "vt", rank: 52, prev: 51 },
            { uid: "wm", rank: 52, prev: 51 },
            { uid: "psu", rank: 55, prev: 59 },
            { uid: "purdue", rank: 55, prev: 46 },
            { uid: "scu", rank: 55, prev: 59 },
            { uid: "umiami", rank: 55, prev: 64 },
            { uid: "brandeis", rank: 59, prev: 69 },
            { uid: "fsu", rank: 59, prev: 51 },
            { uid: "gwu", rank: 59, prev: 59 },
            { uid: "stevens", rank: 59, prev: 80 },
            { uid: "stonybrook", rank: 59, prev: 59 },
            { uid: "tamu", rank: 59, prev: 51 },
            { uid: "tulane", rank: 59, prev: 69 },
            { uid: "umass", rank: 59, prev: 64 },
            { uid: "umn", rank: 59, prev: 59 },
            { uid: "pitt", rank: 59, prev: 69 },
            { uid: "msu", rank: 69, prev: 64 },
            { uid: "rpi", rank: 69, prev: 64 },
            { uid: "ucmerced", rank: 69, prev: 57 },
            { uid: "syracuse", rank: 72, prev: 75 },
            { uid: "binghamton", rank: 73, prev: 73 },
            { uid: "howard", rank: 73, prev: 88 },
            { uid: "iu", rank: 73, prev: 73 },
            { uid: "ncsu", rank: 73, prev: 64 },
            { uid: "rutgers_newark", rank: 73, prev: 75 },
            { uid: "uconn", rank: 73, prev: 69 },
            { uid: "wpi", rank: 73, prev: 84 },
            { uid: "clemson", rank: 80, prev: 75 },
            { uid: "mines", rank: 80, prev: 80 },
            { uid: "drexel", rank: 80, prev: 80 },
            { uid: "pepperdine", rank: 80, prev: 84 },
            { uid: "ucr", rank: 80, prev: 75 },
            { uid: "fordham", rank: 85, prev: 97 },
            { uid: "njit", rank: 85, prev: 80 },
            { uid: "smu", rank: 85, prev: 88 },
            { uid: "buffalo", rank: 85, prev: 75 },
            { uid: "udel", rank: 85, prev: 88 },
            { uid: "baylor", rank: 90, prev: 88 },
            { uid: "gonzaga", rank: 90, prev: 102 },
            { uid: "marquette", rank: 90, prev: 88 },
            { uid: "tcu", rank: 90, prev: 97 },
            { uid: "yeshiva", rank: 90, prev: 84 },
            { uid: "american", rank: 95, prev: 88 },
            { uid: "rit", rank: 95, prev: 88 },
            { uid: "rutgers_camden", rank: 95, prev: 97 },
            { uid: "uic", rank: 95, prev: 84 },
            { uid: "mizzou", rank: 95, prev: 102 },
            { uid: "auburn", rank: 100, prev: 102 },
            { uid: "chapman", rank: 100, prev: 110 },
            { uid: "creighton", rank: 100, prev: 117 },
            { uid: "elon", rank: 100, prev: 117 },
            { uid: "fiu", rank: 100, prev: 97 },
            { uid: "slu", rank: 100, prev: 102 },
            { uid: "uiowa", rank: 100, prev: 102 },
            { uid: "usd", rank: 100, prev: 110 },
            { uid: "usf", rank: 100, prev: 88 }
        ]
    },

    law: {
        key: "law",
        icon: "⚖️",
        label: "法学院 Top 50+",
        shortLabel: "法学院",
        title: "U.S. News 美国最佳法学院排名（含传统 T14）",
        hasT14: true,
        has51to100: false,
        items: [
            { uid: "yale", rank: 1, prev: 1, nameCn: "耶鲁大学法学院", shortEn: "Yale Law", fullEn: "Yale Law School", url: "https://law.yale.edu" },
            { uid: "stanford", rank: 1, prev: 1, nameCn: "斯坦福大学法学院", shortEn: "Stanford Law", fullEn: "Stanford Law School", url: "https://law.stanford.edu" },
            { uid: "uchicago", rank: 3, prev: 3, nameCn: "芝加哥大学法学院", shortEn: "UChicago Law", fullEn: "University of Chicago Law School", url: "https://www.law.uchicago.edu" },
            { uid: "harvard", rank: 4, prev: 4, nameCn: "哈佛大学法学院", shortEn: "Harvard Law", fullEn: "Harvard Law School", url: "https://hls.harvard.edu" },
            { uid: "duke", rank: 4, prev: 4, nameCn: "杜克大学法学院", shortEn: "Duke Law", fullEn: "Duke University School of Law", url: "https://law.duke.edu" },
            { uid: "upenn", rank: 4, prev: 4, nameCn: "宾夕法尼亚大学凯里法学院", shortEn: "UPenn Carey Law", fullEn: "University of Pennsylvania Carey Law School", url: "https://www.law.upenn.edu" },
            { uid: "uva", rank: 4, prev: 4, nameCn: "弗吉尼亚大学法学院", shortEn: "UVA Law", fullEn: "University of Virginia School of Law", url: "https://www.law.virginia.edu" },
            { uid: "columbia", rank: 8, prev: 8, nameCn: "哥伦比亚大学法学院", shortEn: "Columbia Law", fullEn: "Columbia Law School", url: "https://www.law.columbia.edu" },
            { uid: "nyu", rank: 9, prev: 9, nameCn: "纽约大学法学院", shortEn: "NYU Law", fullEn: "New York University School of Law", url: "https://www.law.nyu.edu" },
            { uid: "northwestern", rank: 9, prev: 9, nameCn: "西北大学普利兹克法学院", shortEn: "Northwestern Law", fullEn: "Northwestern Pritzker School of Law", url: "https://www.law.northwestern.edu" },
            { uid: "umich", rank: 9, prev: 10, nameCn: "密歇根大学法学院", shortEn: "Michigan Law", fullEn: "University of Michigan Law School", url: "https://michigan.law.umich.edu" },
            { uid: "ucb", rank: 12, prev: 12, nameCn: "加州大学伯克利分校法学院", shortEn: "Berkeley Law", fullEn: "UC Berkeley School of Law", url: "https://www.law.berkeley.edu" },
            { uid: "ucla", rank: 13, prev: 13, nameCn: "加州大学洛杉矶分校法学院", shortEn: "UCLA Law", fullEn: "UCLA School of Law", url: "https://law.ucla.edu" },
            { uid: "cornell", rank: 14, prev: 14, nameCn: "康奈尔大学法学院", shortEn: "Cornell Law", fullEn: "Cornell Law School", url: "https://www.lawschool.cornell.edu" },
            { uid: "georgetown", rank: 14, prev: 14, nameCn: "乔治城大学法律中心", shortEn: "Georgetown Law", fullEn: "Georgetown University Law Center", url: "https://www.law.georgetown.edu" },
            { uid: "washu", rank: 14, prev: 16, nameCn: "圣路易斯华盛顿大学法学院", shortEn: "WashU Law", fullEn: "Washington University School of Law", url: "https://law.washu.edu" },
            { uid: "utaustin", rank: 14, prev: 16, nameCn: "德克萨斯大学奥斯汀分校法学院", shortEn: "Texas Law", fullEn: "University of Texas at Austin School of Law", url: "https://law.utexas.edu" },
            { uid: "vanderbilt", rank: 18, prev: 19, nameCn: "范德堡大学法学院", shortEn: "Vanderbilt Law", fullEn: "Vanderbilt University Law School", url: "https://law.vanderbilt.edu" },
            { uid: "uga", rank: 19, prev: 20, nameCn: "佐治亚大学法学院", shortEn: "Georgia Law", fullEn: "University of Georgia School of Law", url: "https://www.law.uga.edu" },
            { uid: "notredame", rank: 20, prev: 20, nameCn: "圣母大学法学院", shortEn: "Notre Dame Law", fullEn: "Notre Dame Law School", url: "https://law.nd.edu" },
            { uid: "unc", rank: 20, prev: 20, nameCn: "北卡罗来纳大学教堂山分校法学院", shortEn: "UNC Law", fullEn: "University of North Carolina School of Law", url: "https://law.unc.edu" },
            { uid: "usc", rank: 20, prev: 16, nameCn: "南加州大学古尔德法学院", shortEn: "USC Gould", fullEn: "USC Gould School of Law", url: "https://gould.usc.edu" },
            { uid: "umn", rank: 20, prev: 16, nameCn: "明尼苏达大学法学院", shortEn: "Minnesota Law", fullEn: "University of Minnesota Law School", url: "https://law.umn.edu" },
            { uid: "bu", rank: 24, prev: 24, nameCn: "波士顿大学法学院", shortEn: "BU Law", fullEn: "Boston University School of Law", url: "https://www.bu.edu/law" },
            { uid: "uf", rank: 24, prev: 28, nameCn: "佛罗里达大学莱文法学院", shortEn: "UF Levin Law", fullEn: "University of Florida Levin College of Law", url: "https://www.law.ufl.edu" },
            { uid: "osu", rank: 26, prev: 22, nameCn: "俄亥俄州立大学莫里茨法学院", shortEn: "Ohio State Moritz", fullEn: "Ohio State University Moritz College of Law", url: "https://moritzlaw.osu.edu" },
            { uid: "bc", rank: 27, prev: 28, nameCn: "波士顿学院法学院", shortEn: "BC Law", fullEn: "Boston College Law School", url: "https://www.bc.edu/law" },
            { uid: "gwu", rank: 27, prev: 31, nameCn: "乔治华盛顿大学法学院", shortEn: "GW Law", fullEn: "George Washington University Law School", url: "https://www.law.gwu.edu" },
            { uid: "alabama", rank: 29, prev: 36, nameCn: "阿拉巴马大学法学院", shortEn: "Alabama Law", fullEn: "University of Alabama School of Law", url: "https://www.law.ua.edu" },
            { uid: "fordham", rank: 30, prev: 33, nameCn: "福特汉姆大学法学院", shortEn: "Fordham Law", fullEn: "Fordham University School of Law", url: "https://www.fordham.edu/law" },
            { uid: "emory", rank: 30, prev: 36, nameCn: "埃默里大学法学院", shortEn: "Emory Law", fullEn: "Emory University School of Law", url: "https://law.emory.edu" },
            { uid: "wakeforest", rank: 30, prev: 22, nameCn: "维克森林大学法学院", shortEn: "Wake Forest Law", fullEn: "Wake Forest University School of Law", url: "https://law.wfu.edu" },
            { uid: "wlu", rank: 30, prev: 33, nameCn: "华盛顿与李大学法学院", shortEn: "W&L Law", fullEn: "Washington and Lee University School of Law", url: "https://law.wlu.edu" },
            { uid: "asu", rank: 34, prev: 36, nameCn: "亚利桑那州立大学奥康纳法学院", shortEn: "ASU Law", fullEn: "Arizona State University Sandra Day O'Connor College of Law", url: "https://law.asu.edu" },
            { uid: "byu", rank: 34, prev: 28, nameCn: "杨百翰大学克拉克法学院", shortEn: "BYU Law", fullEn: "Brigham Young University J. Reuben Clark Law School", url: "https://law.byu.edu" },
            { uid: "uiuc", rank: 36, prev: 36, nameCn: "伊利诺伊大学厄巴纳-香槟分校法学院", shortEn: "Illinois Law", fullEn: "University of Illinois College of Law", url: "https://law.illinois.edu" },
            { uid: "wisc", rank: 36, prev: 31, nameCn: "威斯康星大学麦迪逊分校法学院", shortEn: "Wisconsin Law", fullEn: "University of Wisconsin Law School", url: "https://law.wisc.edu" },
            { uid: "iu", rank: 38, prev: 45, nameCn: "印第安纳大学摩利尔法学院", shortEn: "Indiana Maurer", fullEn: "Indiana University Maurer School of Law", url: "https://law.indiana.edu" },
            { uid: "uiowa", rank: 38, prev: 36, nameCn: "爱荷华大学法学院", shortEn: "Iowa Law", fullEn: "University of Iowa College of Law", url: "https://law.uiowa.edu" },
            { uid: "wm", rank: 38, prev: 33, nameCn: "威廉玛丽法学院", shortEn: "William & Mary Law", fullEn: "William & Mary Law School", url: "https://law.wm.edu" },
            { uid: "gmu", rank: 41, prev: 28, nameCn: "乔治梅森大学斯卡利亚法学院", shortEn: "GMU Scalia Law", fullEn: "George Mason University Antonin Scalia Law School", url: "https://www.law.gmu.edu" },
            { uid: "tamu", rank: 41, prev: 26, nameCn: "德克萨斯农工大学法学院", shortEn: "Texas A&M Law", fullEn: "Texas A&M University School of Law", url: "https://law.tamu.edu" },
            { uid: "uci", rank: 41, prev: 42, nameCn: "加州大学尔湾分校法学院", shortEn: "UCI Law", fullEn: "UC Irvine School of Law", url: "https://www.law.uci.edu" },
            { uid: "smu", rank: 44, prev: 42, nameCn: "南卫理公会大学戴德曼法学院", shortEn: "SMU Dedman", fullEn: "SMU Dedman School of Law", url: "https://www.smu.edu/law" },
            { uid: "pepperdine", rank: 45, prev: 49, nameCn: "佩珀代因大学卡鲁索法学院", shortEn: "Pepperdine Law", fullEn: "Pepperdine Caruso School of Law", url: "https://law.pepperdine.edu" },
            { uid: "villanova", rank: 45, prev: 49, nameCn: "维拉诺瓦大学查尔斯威格法学院", shortEn: "Villanova Law", fullEn: "Villanova University Charles Widger School of Law", url: "https://www1.villanova.edu/university/law.html" },
            { uid: "colorado", rank: 47, prev: 45, nameCn: "科罗拉多大学博尔德分校法学院", shortEn: "Colorado Law", fullEn: "University of Colorado Law School", url: "https://www.colorado.edu/law" },
            { uid: "fsu", rank: 48, prev: 48, nameCn: "佛罗里达州立大学法学院", shortEn: "FSU Law", fullEn: "Florida State University College of Law", url: "https://law.fsu.edu" },
            { uid: "temple", rank: 48, prev: 55, nameCn: "天普大学比斯利法学院", shortEn: "Temple Law", fullEn: "Temple University Beasley School of Law", url: "https://law.temple.edu" },
            { uid: "baylor", rank: 50, prev: 45, nameCn: "贝勒大学法学院", shortEn: "Baylor Law", fullEn: "Baylor University School of Law", url: "https://law.baylor.edu" },
            { uid: "brooklaw", rank: 50, prev: 55, nameCn: "布鲁克林法学院", shortEn: "Brooklyn Law", fullEn: "Brooklyn Law School", url: "https://www.brooklaw.edu" },
            { uid: "uw", rank: 50, prev: 45, nameCn: "华盛顿大学法学院", shortEn: "UW Law", fullEn: "University of Washington School of Law", url: "https://www.law.uw.edu" },
            { uid: "gsu", rank: 50, prev: 55, nameCn: "佐治亚州立大学法学院", shortEn: "Georgia State Law", fullEn: "Georgia State University College of Law", url: "https://law.gsu.edu" }
        ]
    },

    cs: {
        key: "cs",
        icon: "💻",
        label: "本科计算机科学 (CS)",
        shortLabel: "本科CS",
        title: "U.S. News 美国最佳本科计算机科学（CS）排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "stanford", rank: 1, prev: 2 },
            { uid: "cmu", rank: 2, prev: 1 },
            { uid: "mit", rank: 2, prev: 1 },
            { uid: "ucb", rank: 2, prev: 1 },
            { uid: "uiuc", rank: 5, prev: 5 },
            { uid: "princeton", rank: 5, prev: 5 },
            { uid: "cornell", rank: 7, prev: 7 },
            { uid: "gatech", rank: 7, prev: 7 },
            { uid: "uw", rank: 7, prev: 7 },
            { uid: "caltech", rank: 10, prev: 10 },
            { uid: "umich", rank: 10, prev: 10 },
            { uid: "utaustin", rank: 10, prev: 10 },
            { uid: "columbia", rank: 13, prev: 13 },
            { uid: "harvard", rank: 13, prev: 13 },
            { uid: "ucla", rank: 13, prev: 13 },
            { uid: "ucsd", rank: 13, prev: 13 },
            { uid: "purdue", rank: 17, prev: 16 },
            { uid: "umd", rank: 17, prev: 16 },
            { uid: "upenn", rank: 17, prev: 16 },
            { uid: "wisc", rank: 17, prev: 16 },
            { uid: "duke", rank: 21, prev: 21 },
            { uid: "jhu", rank: 21, prev: 21 },
            { uid: "usc", rank: 21, prev: 21 },
            { uid: "yale", rank: 21, prev: 21 },
            { uid: "brown", rank: 25, prev: 25 },
            { uid: "northwestern", rank: 25, prev: 25 },
            { uid: "rice", rank: 25, prev: 25 },
            { uid: "uci", rank: 25, prev: 27 },
            { uid: "unc", rank: 25, prev: 27 },
            { uid: "umass", rank: 30, prev: 31 },
            { uid: "uva", rank: 30, prev: 31 },
            { uid: "nyu", rank: 32, prev: 31 },
            { uid: "ucdavis", rank: 32, prev: 34 },
            { uid: "ucsb", rank: 32, prev: 34 },
            { uid: "vt", rank: 32, prev: 34 },
            { uid: "neu", rank: 36, prev: 38 },
            { uid: "osu", rank: 36, prev: 34 },
            { uid: "tamu", rank: 36, prev: 38 }
        ]
    },

    engineering: {
        key: "engineering",
        icon: "⚙️",
        label: "本科工程 (Engineering)",
        shortLabel: "本科工程",
        title: "U.S. News 美国最佳本科工程学院排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "mit", rank: 1, prev: 1 },
            { uid: "stanford", rank: 2, prev: 2 },
            { uid: "gatech", rank: 3, prev: 3 },
            { uid: "ucb", rank: 3, prev: 3 },
            { uid: "caltech", rank: 5, prev: 5 },
            { uid: "umich", rank: 6, prev: 6 },
            { uid: "cmu", rank: 7, prev: 7 },
            { uid: "purdue", rank: 8, prev: 8 },
            { uid: "uiuc", rank: 8, prev: 7 },
            { uid: "cornell", rank: 10, prev: 10 },
            { uid: "utaustin", rank: 10, prev: 10 },
            { uid: "tamu", rank: 12, prev: 12 },
            { uid: "princeton", rank: 13, prev: 13 },
            { uid: "jhu", rank: 14, prev: 14 },
            { uid: "northwestern", rank: 14, prev: 14 },
            { uid: "ucla", rank: 16, prev: 16 },
            { uid: "vt", rank: 16, prev: 16 },
            { uid: "wisc", rank: 16, prev: 16 },
            { uid: "columbia", rank: 19, prev: 19 },
            { uid: "duke", rank: 19, prev: 19 },
            { uid: "ucsd", rank: 19, prev: 19 },
            { uid: "upenn", rank: 19, prev: 19 },
            { uid: "uw", rank: 19, prev: 19 },
            { uid: "rice", rank: 24, prev: 24 },
            { uid: "umd", rank: 24, prev: 24 },
            { uid: "ncsu", rank: 26, prev: 27 },
            { uid: "osu", rank: 26, prev: 27 },
            { uid: "psu", rank: 26, prev: 24 },
            { uid: "harvard", rank: 29, prev: 27 },
            { uid: "usc", rank: 29, prev: 27 },
            { uid: "colorado", rank: 31, prev: 31 },
            { uid: "ucdavis", rank: 31, prev: 31 },
            { uid: "uf", rank: 31, prev: 34 },
            { uid: "umn", rank: 31, prev: 31 },
            { uid: "uva", rank: 31, prev: 34 },
            { uid: "uci", rank: 36, prev: 34 },
            { uid: "ucsb", rank: 36, prev: 34 }
        ]
    },

    business: {
        key: "business",
        icon: "📈",
        label: "本科商科 (Business)",
        shortLabel: "本科商科",
        title: "U.S. News 美国最佳本科商学院排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "upenn", rank: 1, prev: 1, nameCn: "宾夕法尼亚大学沃顿商学院", shortEn: "UPenn Wharton", fullEn: "University of Pennsylvania (Wharton)", url: "https://undergrad.wharton.upenn.edu" },
            { uid: "mit", rank: 2, prev: 2, nameCn: "麻省理工学院斯隆管理学院", shortEn: "MIT Sloan", fullEn: "Massachusetts Institute of Technology (Sloan)", url: "https://mitsloan.mit.edu/undergrad" },
            { uid: "ucb", rank: 2, prev: 2, nameCn: "加州大学伯克利分校哈斯商学院", shortEn: "UC Berkeley Haas", fullEn: "University of California, Berkeley (Haas)", url: "https://haas.berkeley.edu/undergrad" },
            { uid: "umich", rank: 4, prev: 4, nameCn: "密歇根大学罗斯商学院", shortEn: "Michigan Ross", fullEn: "University of Michigan-Ann Arbor (Ross)", url: "https://michiganross.umich.edu/undergraduate/bba" },
            { uid: "nyu", rank: 5, prev: 5, nameCn: "纽约大学斯特恩商学院", shortEn: "NYU Stern", fullEn: "New York University (Stern)", url: "https://www.stern.nyu.edu/programs-admissions/undergraduate" },
            { uid: "utaustin", rank: 5, prev: 5, nameCn: "德克萨斯大学麦库姆斯商学院", shortEn: "UT Austin McCombs", fullEn: "University of Texas at Austin (McCombs)", url: "https://www.mccombs.utexas.edu/undergraduate" },
            { uid: "cmu", rank: 7, prev: 7, nameCn: "卡内基梅隆大学泰珀商学院", shortEn: "CMU Tepper", fullEn: "Carnegie Mellon University (Tepper)", url: "https://www.cmu.edu/tepper/programs/undergraduate-business" },
            { uid: "cornell", rank: 8, prev: 8, nameCn: "康奈尔大学戴森应用经济管理学院", shortEn: "Cornell Dyson", fullEn: "Cornell University (Dyson)", url: "https://dyson.cornell.edu" },
            { uid: "iu", rank: 8, prev: 8, nameCn: "印第安纳大学凯莱商学院", shortEn: "Indiana Kelley", fullEn: "Indiana University Bloomington (Kelley)", url: "https://kelley.iu.edu/programs/undergrad" },
            { uid: "unc", rank: 8, prev: 8, nameCn: "北卡罗来纳大学凯南-弗拉格勒商学院", shortEn: "UNC Kenan-Flagler", fullEn: "University of North Carolina at Chapel Hill (Kenan-Flagler)", url: "https://www.kenan-flagler.unc.edu/programs/undergraduate-business" },
            { uid: "usc", rank: 8, prev: 11, nameCn: "南加州大学马歇尔商学院", shortEn: "USC Marshall", fullEn: "University of Southern California (Marshall)", url: "https://www.marshall.usc.edu/programs/undergraduate-programs" },
            { uid: "uva", rank: 8, prev: 11, nameCn: "弗吉尼亚大学麦金太尔商学院", shortEn: "UVA McIntire", fullEn: "University of Virginia (McIntire)", url: "https://www.commerce.virginia.edu" },
            { uid: "notredame", rank: 13, prev: 11, nameCn: "圣母大学门多萨商学院", shortEn: "Notre Dame Mendoza", fullEn: "University of Notre Dame (Mendoza)", url: "https://mendoza.nd.edu/undergraduate" },
            { uid: "washu", rank: 13, prev: 14, nameCn: "圣路易斯华盛顿大学奥林商学院", shortEn: "WashU Olin", fullEn: "Washington University in St. Louis (Olin)", url: "https://olin.wustl.edu" },
            { uid: "emory", rank: 15, prev: 14, nameCn: "埃默里大学戈伊苏埃塔商学院", shortEn: "Emory Goizueta", fullEn: "Emory University (Goizueta)", url: "https://goizueta.emory.edu/undergraduate-business-degree" },
            { uid: "georgetown", rank: 15, prev: 14, nameCn: "乔治城大学麦克唐纳商学院", shortEn: "Georgetown McDonough", fullEn: "Georgetown University (McDonough)", url: "https://msb.georgetown.edu/undergraduate" },
            { uid: "gatech", rank: 17, prev: 18, nameCn: "佐治亚理工学院谢勒商学院", shortEn: "Georgia Tech Scheller", fullEn: "Georgia Institute of Technology (Scheller)", url: "https://www.scheller.gatech.edu/explore-programs/undergraduate" },
            { uid: "osu", rank: 17, prev: 18, nameCn: "俄亥俄州立大学费舍尔商学院", shortEn: "Ohio State Fisher", fullEn: "Ohio State University (Fisher)", url: "https://fisher.osu.edu/undergraduate" },
            { uid: "uiuc", rank: 17, prev: 18, nameCn: "伊利诺伊大学吉斯商学院", shortEn: "Illinois Gies", fullEn: "University of Illinois Urbana-Champaign (Gies)", url: "https://giesbusiness.illinois.edu/undergraduate-hub" },
            { uid: "wisc", rank: 17, prev: 18, nameCn: "威斯康星大学麦迪逊分校商学院", shortEn: "Wisconsin Business", fullEn: "University of Wisconsin-Madison", url: "https://business.wisc.edu/undergraduate" },
            { uid: "bc", rank: 21, prev: 21, nameCn: "波士顿学院卡罗尔管理学院", shortEn: "BC Carroll", fullEn: "Boston College (Carroll)", url: "https://www.bc.edu/bc-web/schools/carroll-school.html" },
            { uid: "psu", rank: 21, prev: 21, nameCn: "宾夕法尼亚州立大学斯米尔商学院", shortEn: "Penn State Smeal", fullEn: "Pennsylvania State University-University Park (Smeal)", url: "https://www.smeal.psu.edu" },
            { uid: "purdue", rank: 21, prev: 21, nameCn: "普渡大学丹尼尔斯商学院", shortEn: "Purdue Daniels", fullEn: "Purdue University-West Lafayette (Daniels)", url: "https://business.purdue.edu/undergraduate" },
            { uid: "umd", rank: 21, prev: 24, nameCn: "马里兰大学史密斯商学院", shortEn: "Maryland Smith", fullEn: "University of Maryland, College Park (Smith)", url: "https://www.rhsmith.umd.edu/programs/undergraduate" },
            { uid: "umn", rank: 21, prev: 21, nameCn: "明尼苏达大学卡尔森管理学院", shortEn: "Minnesota Carlson", fullEn: "University of Minnesota-Twin Cities (Carlson)", url: "https://carlsonschool.umn.edu/degrees/undergraduate" },
            { uid: "asu", rank: 26, prev: 27, nameCn: "亚利桑那州立大学凯瑞商学院", shortEn: "ASU W.P. Carey", fullEn: "Arizona State University (W.P. Carey)", url: "https://wpcarey.asu.edu/undergraduate-degrees" },
            { uid: "babson", rank: 26, prev: 27, nameCn: "巴布森学院", shortEn: "Babson", fullEn: "Babson College", url: "https://www.babson.edu/undergraduate" },
            { uid: "msu", rank: 26, prev: 27, nameCn: "密歇根州立大学布罗德商学院", shortEn: "MSU Broad", fullEn: "Michigan State University (Broad)", url: "https://broad.msu.edu/undergraduate" },
            { uid: "tamu", rank: 26, prev: 24, nameCn: "德克萨斯农工大学梅斯商学院", shortEn: "Texas A&M Mays", fullEn: "Texas A&M University (Mays)", url: "https://mays.tamu.edu/undergraduate" },
            { uid: "uf", rank: 26, prev: 24, nameCn: "佛罗里达大学沃灵顿商学院", shortEn: "UF Warrington", fullEn: "University of Florida (Warrington)", url: "https://warrington.ufl.edu/undergraduate" },
            { uid: "uga", rank: 26, prev: 27, nameCn: "佐治亚大学特里商学院", shortEn: "UGA Terry", fullEn: "University of Georgia (Terry)", url: "https://www.terry.uga.edu/undergraduate" },
            { uid: "uw", rank: 26, prev: 27, nameCn: "华盛顿大学福斯特商学院", shortEn: "UW Foster", fullEn: "University of Washington (Foster)", url: "https://foster.uw.edu/academics/degree-programs/undergraduate-programs" },
            { uid: "wakeforest", rank: 33, prev: 33, nameCn: "维克森林大学商学院", shortEn: "Wake Forest Business", fullEn: "Wake Forest University", url: "https://business.wfu.edu" },
            { uid: "bu", rank: 34, prev: 36, nameCn: "波士顿大学奎斯特罗姆商学院", shortEn: "BU Questrom", fullEn: "Boston University (Questrom)", url: "https://www.bu.edu/questrom" },
            { uid: "rice", rank: 34, prev: 38, nameCn: "莱斯大学琼斯商学院", shortEn: "Rice Business", fullEn: "Rice University", url: "https://business.rice.edu/undergraduate" },
            { uid: "smu", rank: 34, prev: 33, nameCn: "南卫理公会大学考克斯商学院", shortEn: "SMU Cox", fullEn: "Southern Methodist University (Cox)", url: "https://www.smu.edu/cox" },
            { uid: "arizona", rank: 34, prev: 33, nameCn: "亚利桑那大学埃勒管理学院", shortEn: "Arizona Eller", fullEn: "University of Arizona (Eller)", url: "https://eller.arizona.edu/programs/undergraduate" }
        ]
    },

    economics: {
        key: "economics",
        icon: "📊",
        label: "本科经济学 (Economics)",
        shortLabel: "本科经济",
        title: "U.S. News 美国最佳本科经济学排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "harvard", rank: 1, prev: 1 },
            { uid: "mit", rank: 1, prev: 1 },
            { uid: "princeton", rank: 1, prev: 1 },
            { uid: "stanford", rank: 1, prev: 1 },
            { uid: "uchicago", rank: 1, prev: 1 },
            { uid: "ucb", rank: 6, prev: 6 },
            { uid: "yale", rank: 6, prev: 6 },
            { uid: "columbia", rank: 8, prev: 8 },
            { uid: "northwestern", rank: 8, prev: 8 },
            { uid: "upenn", rank: 10, prev: 10 },
            { uid: "duke", rank: 11, prev: 11 },
            { uid: "nyu", rank: 11, prev: 11 },
            { uid: "ucla", rank: 11, prev: 11 },
            { uid: "umich", rank: 11, prev: 11 },
            { uid: "brown", rank: 15, prev: 15 },
            { uid: "caltech", rank: 15, prev: 15 },
            { uid: "cornell", rank: 15, prev: 15 },
            { uid: "ucsd", rank: 15, prev: 15 },
            { uid: "wisc", rank: 15, prev: 15 },
            { uid: "cmu", rank: 20, prev: 20 },
            { uid: "dartmouth", rank: 20, prev: 20 },
            { uid: "jhu", rank: 20, prev: 20 },
            { uid: "umn", rank: 20, prev: 20 },
            { uid: "uva", rank: 24, prev: 24 },
            { uid: "vanderbilt", rank: 24, prev: 24 },
            { uid: "washu", rank: 24, prev: 24 },
            { uid: "georgetown", rank: 27, prev: 27 },
            { uid: "utaustin", rank: 27, prev: 27 },
            { uid: "bu", rank: 29, prev: 31 },
            { uid: "umd", rank: 29, prev: 29 },
            { uid: "unc", rank: 29, prev: 29 },
            { uid: "rochester", rank: 29, prev: 29 },
            { uid: "usc", rank: 33, prev: 33 },
            { uid: "ucdavis", rank: 33, prev: 33 },
            { uid: "uiuc", rank: 33, prev: 33 }
        ]
    },

    psychology: {
        key: "psychology",
        icon: "🧠",
        label: "本科心理学 (Psychology)",
        shortLabel: "本科心理",
        title: "U.S. News 美国最佳本科心理学排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "stanford", rank: 1, prev: 1 },
            { uid: "ucb", rank: 1, prev: 1 },
            { uid: "harvard", rank: 3, prev: 3 },
            { uid: "ucla", rank: 3, prev: 3 },
            { uid: "umich", rank: 5, prev: 5 },
            { uid: "yale", rank: 5, prev: 5 },
            { uid: "mit", rank: 7, prev: 7 },
            { uid: "princeton", rank: 7, prev: 7 },
            { uid: "uiuc", rank: 7, prev: 7 },
            { uid: "umn", rank: 7, prev: 7 },
            { uid: "upenn", rank: 7, prev: 7 },
            { uid: "columbia", rank: 12, prev: 12 },
            { uid: "duke", rank: 12, prev: 12 },
            { uid: "northwestern", rank: 12, prev: 12 },
            { uid: "unc", rank: 12, prev: 12 },
            { uid: "utaustin", rank: 12, prev: 12 },
            { uid: "wisc", rank: 12, prev: 12 },
            { uid: "washu", rank: 12, prev: 18 },
            { uid: "cmu", rank: 19, prev: 19 },
            { uid: "cornell", rank: 19, prev: 19 },
            { uid: "nyu", rank: 19, prev: 19 },
            { uid: "ucsd", rank: 19, prev: 19 },
            { uid: "uw", rank: 19, prev: 19 },
            { uid: "brown", rank: 24, prev: 24 },
            { uid: "emory", rank: 24, prev: 24 },
            { uid: "iu", rank: 24, prev: 24 },
            { uid: "jhu", rank: 24, prev: 24 },
            { uid: "osu", rank: 24, prev: 24 },
            { uid: "uva", rank: 24, prev: 24 },
            { uid: "vanderbilt", rank: 24, prev: 24 },
            { uid: "ucdavis", rank: 31, prev: 31 },
            { uid: "uci", rank: 31, prev: 31 },
            { uid: "umd", rank: 31, prev: 31 },
            { uid: "usc", rank: 31, prev: 31 }
        ]
    },

    nursing: {
        key: "nursing",
        icon: "🩺",
        label: "本科护理学 (Nursing)",
        shortLabel: "本科护理",
        title: "U.S. News 美国最佳本科护理学（BSN）排名",
        hasT14: false,
        has51to100: false,
        items: [
            { uid: "upenn", rank: 1, prev: 1 },
            { uid: "duke", rank: 2, prev: 2 },
            { uid: "emory", rank: 3, prev: 3 },
            { uid: "osu", rank: 4, prev: 4 },
            { uid: "uw", rank: 4, prev: 4 },
            { uid: "umich", rank: 6, prev: 6 },
            { uid: "unc", rank: 6, prev: 6 },
            { uid: "pitt", rank: 6, prev: 8 },
            { uid: "uab", rank: 9, prev: 10 },
            { uid: "ucla", rank: 9, prev: 10 },
            { uid: "uiowa", rank: 9, prev: 8 },
            { uid: "uic", rank: 12, prev: 12 },
            { uid: "umn", rank: 12, prev: 12 },
            { uid: "uva", rank: 12, prev: 12 },
            { uid: "bc", rank: 15, prev: 15 },
            { uid: "cwru", rank: 15, prev: 15 },
            { uid: "nyu", rank: 15, prev: 15 },
            { uid: "rutgers", rank: 15, prev: 18 },
            { uid: "uci", rank: 15, prev: 18 },
            { uid: "uf", rank: 15, prev: 15 },
            { uid: "utah", rank: 15, prev: 18 },
            { uid: "utaustin", rank: 15, prev: 15 },
            { uid: "rochester", rank: 23, prev: 23 },
            { uid: "uthscsa", rank: 23, prev: 23 },
            { uid: "wisc", rank: 23, prev: 23 },
            { uid: "villanova", rank: 26, prev: 26 },
            { uid: "asu", rank: 27, prev: 29 },
            { uid: "iu", rank: 27, prev: 27 },
            { uid: "msu", rank: 27, prev: 27 },
            { uid: "psu", rank: 27, prev: 29 },
            { uid: "purdue", rank: 27, prev: 29 },
            { uid: "arizona", rank: 27, prev: 27 },
            { uid: "umiami", rank: 27, prev: 29 }
        ]
    }
};

const STATE_NAMES = {
    "AL": "阿拉巴马州", "AZ": "亚利桑那州", "CA": "加利福尼亚州", "CO": "科罗拉多州",
    "CT": "康涅狄格州", "D.C.": "华盛顿哥伦比亚特区", "DE": "特拉华州", "FL": "佛罗里达州",
    "GA": "佐治亚州", "IA": "爱荷华州", "IL": "伊利诺伊州", "IN": "印第安纳州",
    "LA": "路易斯安那州", "MA": "马萨诸塞州", "MD": "马里兰州", "MI": "密歇根州",
    "MN": "明尼苏达州", "MO": "密苏里州", "NC": "北卡罗来纳州", "NE": "内布拉斯加州",
    "NH": "新罕布什尔州", "NJ": "新泽西州", "NY": "纽约州", "OH": "俄亥俄州",
    "OR": "俄勒冈州", "PA": "宾夕法尼亚州", "RI": "罗德岛州", "SC": "南卡罗来纳州",
    "TN": "田纳西州", "TX": "德克萨斯州", "UT": "犹他州", "VA": "弗吉尼亚州",
    "WA": "华盛顿州", "WI": "威斯康星州"
};

const UNDERGRAD_KEYS = ["cs", "engineering", "business", "economics", "psychology", "nursing"];

// =========================================================================
// 3. 全局状态管理与 URL Hash 路由
// =========================================================================
const appState = {
    activeBoard: "national",
    selectedState: "ALL",
    selectedType: "ALL",
    selectedRange: "ALL",
    selectedTrend: "ALL",
    searchQuery: "",
    sortBy: "rank",
    sortOrder: "asc",
    compareList: [],
    currentRows: []
};

const tbody = document.getElementById("ranking-tbody");
const emptyState = document.getElementById("empty-state");
const stateSelect = document.getElementById("state-select");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const typeButtons = document.querySelectorAll(".type-btn");
const rangeButtons = document.querySelectorAll(".range-btn");
const trendButtons = document.querySelectorAll(".trend-btn");
const sortHeaders = document.querySelectorAll(".sort-header");
const primaryTabs = document.querySelectorAll(".primary-tab");
const subTabs = document.querySelectorAll(".sub-tab");
const undergradSubnav = document.getElementById("undergrad-subnav");

const statTotal = document.getElementById("stat-total");
const statPrivate = document.getElementById("stat-private");
const statPublic = document.getElementById("stat-public");
const statAvgDiff = document.getElementById("stat-avg-diff");

function getEnrichedBoardItems(boardKey) {
    const board = RANKING_BOARDS[boardKey] || RANKING_BOARDS.national;
    return board.items.map(item => {
        const base = UNI_MASTER[item.uid];
        return {
            uid: item.uid,
            rowId: `${boardKey}-${item.uid}`,
            rankCurrent: item.rank,
            rankPrev: item.prev,
            nameCn: item.nameCn || base.nameCn,
            shortEn: item.shortEn || base.shortEn,
            fullEn: item.fullEn || base.fullEn,
            city: base.city,
            state: base.state,
            type: base.type,
            lat: base.lat,
            lng: base.lng,
            url: item.url || base.url
        };
    });
}

function getUniversityCrossProfile(uid) {
    const base = UNI_MASTER[uid];
    if (!base) return null;

    const records = [];
    Object.values(RANKING_BOARDS).forEach(board => {
        const found = board.items.find(it => it.uid === uid);
        records.push({
            boardKey: board.key,
            icon: board.icon,
            label: board.label,
            shortLabel: board.shortLabel,
            rank: found ? found.rank : null,
            prev: found ? found.prev : null,
            subName: found && found.nameCn ? found.nameCn : null
        });
    });

    return { uid, base, records };
}

let toastTimer = null;
function showToast(msg) {
    const toastEl = document.getElementById("toast-notification");
    const msgEl = document.getElementById("toast-message");
    msgEl.textContent = msg;
    toastEl.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toastEl.classList.add("hidden");
    }, 2600);
}

function switchBoard(boardKey, updateHash = true) {
    if (!RANKING_BOARDS[boardKey]) boardKey = "national";
    appState.activeBoard = boardKey;

    const board = RANKING_BOARDS[boardKey];
    if (appState.selectedRange === "T14" && !board.hasT14) {
        setRangeSelection("ALL", false);
    }
    if (appState.selectedRange === "51_100" && !board.has51to100) {
        setRangeSelection("ALL", false);
    }

    // 更新自动换行的 Pill 导航样式
    const isUndergrad = UNDERGRAD_KEYS.includes(boardKey);
    primaryTabs.forEach(tab => {
        const p = tab.dataset.primary;
        const isActive = (p === boardKey) || (p === "undergrad" && isUndergrad);
        if (isActive) {
            tab.className = "primary-tab inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition bg-white text-slate-900 shadow-md";
        } else {
            tab.className = "primary-tab inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition bg-white/10 text-slate-200 hover:bg-white/15 hover:text-white border border-white/10";
        }
    });

    if (isUndergrad) {
        undergradSubnav.classList.remove("hidden");
        subTabs.forEach(st => {
            if (st.dataset.sub === boardKey) {
                st.className = "sub-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition bg-blue-600 text-white shadow-xs";
            } else {
                st.className = "sub-tab inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition bg-white/5 text-slate-300 hover:bg-white/15 hover:text-white";
            }
        });
    } else {
        undergradSubnav.classList.add("hidden");
    }

    document.getElementById("current-board-icon").textContent = board.icon;
    document.getElementById("current-board-title").textContent = board.title;
    document.getElementById("map-section-title").textContent = `${board.label} · 地理分布`;

    document.getElementById("btn-range-t14").classList.toggle("hidden", !board.hasT14);
    document.getElementById("btn-range-51-100").classList.toggle("hidden", !board.has51to100);
    document.getElementById("btn-range-top50").classList.toggle("hidden", boardKey !== "national" && boardKey !== "law");

    rebuildStateDropdown(boardKey);

    if (updateHash) {
        history.replaceState(null, "", `#${boardKey}`);
    }

    renderTable();
}

function rebuildStateDropdown(boardKey) {
    const items = getEnrichedBoardItems(boardKey);
    const stateCounts = {};
    items.forEach(u => {
        stateCounts[u.state] = (stateCounts[u.state] || 0) + 1;
    });

    const prevSelected = appState.selectedState;
    stateSelect.innerHTML = `<option value="ALL">全部州 / 地区 (All States · ${items.length}所)</option>`;

    const sortedStates = Object.keys(stateCounts).sort((a, b) => a.localeCompare(b));
    sortedStates.forEach(st => {
        const option = document.createElement("option");
        option.value = st;
        const cnName = STATE_NAMES[st] ? ` - ${STATE_NAMES[st]}` : "";
        option.textContent = `${st}${cnName} (${stateCounts[st]}所)`;
        stateSelect.appendChild(option);
    });

    if (prevSelected !== "ALL" && stateCounts[prevSelected]) {
        stateSelect.value = prevSelected;
    } else {
        appState.selectedState = "ALL";
        stateSelect.value = "ALL";
    }
}

function updateSortIcons() {
    const fields = ["rank", "name", "location", "type"];
    fields.forEach(f => {
        const iconEl = document.getElementById(`sort-icon-${f}`);
        if (!iconEl) return;
        if (appState.sortBy === f) {
            iconEl.textContent = appState.sortOrder === "asc" ? "▲" : "▼";
            iconEl.classList.remove("text-slate-300");
            iconEl.classList.add("text-blue-600");
        } else {
            iconEl.textContent = "⇅";
            iconEl.classList.remove("text-blue-600");
            iconEl.classList.add("text-slate-300");
        }
    });
}

function renderRankCell(rankCurrent, rankPrev) {
    const diff = rankPrev - rankCurrent;
    let indicatorHtml = "";

    if (diff > 0) {
        indicatorHtml = `<span class="inline-flex items-center gap-0.5 text-green-700 font-semibold text-xs bg-green-50 border border-green-200/70 px-1.5 py-0.5 rounded" title="较上一年上升 ${diff} 位">▲ ${diff}</span>`;
    } else if (diff < 0) {
        indicatorHtml = `<span class="inline-flex items-center gap-0.5 text-red-700 font-semibold text-xs bg-red-50 border border-red-200/70 px-1.5 py-0.5 rounded" title="较上一年下降 ${Math.abs(diff)} 位">▼ ${Math.abs(diff)}</span>`;
    } else {
        indicatorHtml = `<span class="inline-flex items-center justify-center text-slate-400 font-bold text-xs bg-slate-100 border border-slate-200/70 px-2 py-0.5 rounded" title="与上一年持平">-</span>`;
    }

    const rankNumClass = rankCurrent <= 3 
        ? "inline-flex items-center justify-center w-7 h-7 rounded-lg bg-slate-900 text-slate-50 font-bold text-sm shadow-sm" 
        : (rankCurrent <= 10 
            ? "inline-flex items-center justify-center w-7 h-7 rounded-lg bg-amber-50 text-amber-900 border border-amber-300/80 font-bold text-sm"
            : "inline-block min-w-[2rem] text-center font-bold text-slate-900 text-base");

    return `
        <div class="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-2 tabular-nums">
            <span class="${rankNumClass}">${rankCurrent}</span>
            ${indicatorHtml}
            <span class="hidden sm:inline text-xs text-slate-400 font-medium">（上年 ${rankPrev}）</span>
        </div>
    `;
}

function renderCrossBadgesHtml(uid, currentBoardKey) {
    const profile = getUniversityCrossProfile(uid);
    if (!profile) return "";
    const otherRanked = profile.records.filter(r => r.rank !== null && r.boardKey !== currentBoardKey);
    if (otherRanked.length === 0) return "";

    const sortedOthers = [...otherRanked].sort((a, b) => a.rank - b.rank);
    const topBadges = sortedOthers.slice(0, 4).map(r => {
        const highlight = r.rank <= 10 ? "bg-amber-50 text-amber-800 border-amber-200/80" : "bg-slate-100 text-slate-600 border-slate-200/70";
        return `<button type="button" onclick="openProfileDrawer('${uid}')" class="inline-flex items-center gap-0.5 px-1.5 py-px rounded text-[10px] font-medium border ${highlight} hover:border-blue-400 hover:text-blue-700 transition tabular-nums" title="点击查看跨榜全景档案">${r.shortLabel} #${r.rank}</button>`;
    }).join("");

    const moreTag = sortedOthers.length > 4
        ? `<button type="button" onclick="openProfileDrawer('${uid}')" class="inline-flex items-center px-1.5 py-px rounded text-[10px] font-medium bg-blue-50 text-blue-600 hover:bg-blue-100 transition">+${sortedOthers.length - 4}项</button>`
        : "";

    return `<div class="flex flex-wrap items-center gap-1 mt-1.5">${topBadges}${moreTag}</div>`;
}

function buildGoogleMapsUrl(item) {
    const query = encodeURIComponent(`${item.fullEn}, ${item.city}, ${item.state}`);
    return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function renderTable() {
    const boardItems = getEnrichedBoardItems(appState.activeBoard);
    const query = appState.searchQuery.trim().toLowerCase();

    const filtered = boardItems.filter(item => {
        if (appState.selectedState !== "ALL" && item.state !== appState.selectedState) return false;
        if (appState.selectedType !== "ALL" && item.type !== appState.selectedType) return false;

        if (appState.selectedRange === "TOP10" && item.rankCurrent > 10) return false;
        if (appState.selectedRange === "T14" && item.rankCurrent > 14) return false;
        if (appState.selectedRange === "TOP30" && item.rankCurrent > 30) return false;
        if (appState.selectedRange === "TOP50" && item.rankCurrent > 50) return false;
        if (appState.selectedRange === "51_100" && item.rankCurrent <= 50) return false;

        const diff = item.rankPrev - item.rankCurrent;
        if (appState.selectedTrend === "UP" && diff <= 0) return false;
        if (appState.selectedTrend === "DOWN" && diff >= 0) return false;
        if (appState.selectedTrend === "SAME" && diff !== 0) return false;

        if (query) {
            const base = UNI_MASTER[item.uid];
            const matchCn = item.nameCn.toLowerCase().includes(query) || base.nameCn.toLowerCase().includes(query);
            const matchShort = item.shortEn.toLowerCase().includes(query) || base.shortEn.toLowerCase().includes(query);
            const matchFull = item.fullEn.toLowerCase().includes(query) || base.fullEn.toLowerCase().includes(query);
            const matchCity = item.city.toLowerCase().includes(query);
            const matchState = item.state.toLowerCase().includes(query);
            const stateCn = (STATE_NAMES[item.state] || "").toLowerCase();
            if (!matchCn && !matchShort && !matchFull && !matchCity && !matchState && !stateCn.includes(query)) {
                return false;
            }
        }
        return true;
    });

    const sorted = [...filtered].sort((a, b) => {
        let cmp = 0;
        if (appState.sortBy === "rank") {
            cmp = a.rankCurrent - b.rankCurrent || a.shortEn.localeCompare(b.shortEn);
        } else if (appState.sortBy === "name") {
            cmp = a.shortEn.localeCompare(b.shortEn);
        } else if (appState.sortBy === "location") {
            cmp = a.state.localeCompare(b.state) || a.city.localeCompare(b.city);
        } else if (appState.sortBy === "type") {
            cmp = a.type.localeCompare(b.type, "zh-CN") || a.rankCurrent - b.rankCurrent;
        }
        return appState.sortOrder === "asc" ? cmp : -cmp;
    });

    appState.currentRows = sorted;

    const privateCount = sorted.filter(u => u.type === "私立").length;
    const publicCount = sorted.filter(u => u.type === "公立").length;
    statTotal.textContent = sorted.length;
    statPrivate.textContent = privateCount;
    statPublic.textContent = publicCount;

    if (sorted.length > 0) {
        const totalDiff = sorted.reduce((sum, u) => sum + (u.rankPrev - u.rankCurrent), 0);
        const avg = totalDiff / sorted.length;
        const formattedAvg = (avg > 0 ? "+" : "") + avg.toFixed(1);
        statAvgDiff.textContent = formattedAvg;
        statAvgDiff.className = "text-base sm:text-lg font-bold tabular-nums " + (
            avg > 0 ? "text-emerald-700" : avg < 0 ? "text-rose-700" : "text-slate-700"
        );
    } else {
        statAvgDiff.textContent = "-";
        statAvgDiff.className = "text-base sm:text-lg font-bold tabular-nums text-slate-400";
    }

    if (sorted.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("hidden");
        updateMapPins([]);
        return;
    } else {
        emptyState.classList.add("hidden");
    }

    const rowsHtml = sorted.map(item => {
        const mapsUrl = buildGoogleMapsUrl(item);
        const locationText = `${item.city}, ${item.state}`;
        const isChecked = appState.compareList.includes(item.uid);

        const t14Badge = (appState.activeBoard === "law" && item.rankCurrent <= 14)
            ? `<span class="ml-1.5 inline-flex items-center px-1.5 py-px rounded text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-300/80 align-middle">T14</span>`
            : "";

        const badgeHtml = item.type === "私立"
            ? `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200/80">私立</span>`
            : `<span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">公立</span>`;

        return `
            <tr id="row-${item.rowId}" class="hover:bg-blue-50/40 transition-colors group ${isChecked ? 'bg-blue-50/60' : ''}">
                <!-- 对比复选框 -->
                <td class="py-3 sm:py-3.5 pl-3 sm:pl-4 pr-1 sm:pr-2 text-center align-top sm:align-middle">
                    <input 
                        type="checkbox" 
                        data-uid="${item.uid}" 
                        ${isChecked ? "checked" : ""}
                        onchange="toggleCompareUniversity('${item.uid}', this)"
                        title="勾选加入横向对比（最多4所）"
                        class="w-5 h-5 sm:w-4 sm:h-4 mt-0.5 sm:mt-0 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                    >
                </td>

                <!-- 排名 -->
                <td class="py-3 sm:py-3.5 px-2 sm:px-3 whitespace-nowrap align-top sm:align-middle">
                    ${renderRankCell(item.rankCurrent, item.rankPrev)}
                </td>

                <!-- 名称（简称）与跨榜微章 -->
                <td class="py-3 sm:py-3.5 pl-2 pr-3 sm:px-4">
                    <div>
                        <a 
                            href="${item.url}" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            title="访问 ${item.nameCn}（${item.shortEn}）官方网站"
                            class="inline-flex items-start gap-1.5 font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                        >
                            <div>
                                <div class="leading-snug">${item.nameCn}（${item.shortEn}）${t14Badge}</div>
                                <div class="text-xs font-normal text-slate-400 group-hover:text-blue-500/80 transition-colors mt-0.5">${item.fullEn}</div>
                            </div>
                            <svg class="w-3.5 h-3.5 mt-0.5 text-slate-400 group-hover:text-blue-500 opacity-70 group-hover:opacity-100 transition shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                        </a>
                        <div class="md:hidden mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                            <a href="${mapsUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-blue-600">📍 ${locationText}</a>
                            <span class="${item.type === "私立" ? "text-indigo-600" : "text-emerald-600"} font-semibold">${item.type}</span>
                            <button type="button" onclick="openProfileDrawer('${item.uid}')" class="sm:hidden text-blue-600 font-semibold">档案 ›</button>
                        </div>
                        ${renderCrossBadgesHtml(item.uid, appState.activeBoard)}
                    </div>
                </td>

                <!-- 城市/州 -> Google Maps -->
                <td class="hidden md:table-cell py-3.5 px-4 whitespace-nowrap">
                    <a 
                        href="${mapsUrl}" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        title="在 Google Maps 中查看 ${item.fullEn} 的位置"
                        class="inline-flex items-center gap-1.5 text-slate-600 hover:text-blue-600 hover:underline underline-offset-4 transition-colors"
                    >
                        <svg class="w-3.5 h-3.5 text-rose-500 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                            <path fill-rule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.018.008.006.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clip-rule="evenodd" />
                        </svg>
                        <span>${locationText}</span>
                    </a>
                </td>

                <!-- 私立/公立 -->
                <td class="hidden md:table-cell py-3.5 px-3 text-center whitespace-nowrap">
                    ${badgeHtml}
                </td>

                <!-- 全景档案操作按钮 -->
                <td class="hidden sm:table-cell py-3.5 pl-2 pr-4 text-right whitespace-nowrap">
                    <button 
                        type="button" 
                        onclick="openProfileDrawer('${item.uid}')"
                        class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white transition"
                        title="查看该校在全部 8 大榜单中的跨榜成绩单"
                    >
                        <span>档案</span>
                    </button>
                </td>
            </tr>
        `;
    }).join("");

    tbody.innerHTML = rowsHtml;
    updateMapPins(sorted);
}

// =========================================================================
// 4. 交互式美国地图渲染：点击色块地图保持不动，下方表格自动滚动并高亮
// =========================================================================
const FIPS_TO_STATE = {
    "01": "AL", "02": "AK", "04": "AZ", "05": "AR", "06": "CA", "08": "CO", "09": "CT",
    "10": "DE", "11": "D.C.", "12": "FL", "13": "GA", "15": "HI", "16": "ID", "17": "IL",
    "18": "IN", "19": "IA", "20": "KS", "21": "KY", "22": "LA", "23": "ME", "24": "MD",
    "25": "MA", "26": "MI", "27": "MN", "28": "MS", "29": "MO", "30": "MT", "31": "NE",
    "32": "NV", "33": "NH", "34": "NJ", "35": "NM", "36": "NY", "37": "NC", "38": "ND",
    "39": "OH", "40": "OK", "41": "OR", "42": "PA", "44": "RI", "45": "SC", "46": "SD",
    "47": "TN", "48": "TX", "49": "UT", "50": "VT", "51": "VA", "53": "WA", "54": "WV",
    "55": "WI", "56": "WY"
};

const SKIP_LABEL_STATES = new Set(["D.C.", "RI", "DE", "CT", "NJ", "MD", "MA"]);

const mapState = {
    svg: null,
    zoomLayer: null,
    statesLayer: null,
    labelsLayer: null,
    linksLayer: null,
    pinsLayer: null,
    projection: null,
    zoomBehavior: null,
    currentFiltered: [],
    currentK: 1,
    width: 960,
    height: 540
};

const mapLoading = document.getElementById("map-loading");
const mapPinCountBadge = document.getElementById("map-pin-count-badge");
const mapTooltip = document.getElementById("map-tooltip");
const ttRankBadge = document.getElementById("tt-rank-badge");
const ttTypeBadge = document.getElementById("tt-type-badge");
const ttNameCn = document.getElementById("tt-name-cn");
const ttNameEn = document.getElementById("tt-name-en");
const ttCrossSummary = document.getElementById("tt-cross-summary");
const ttLocation = document.getElementById("tt-location");

async function initUSMap() {
    const width = 960;
    const height = 540;
    mapState.width = width;
    mapState.height = height;

    const svg = d3.select("#us-map-wrapper")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet")
        .attr("class", "w-full h-full block cursor-grab active:cursor-grabbing");

    const zoomLayer = svg.append("g").attr("class", "map-zoom-layer");
    const statesLayer = zoomLayer.append("g").attr("class", "states-layer");
    const labelsLayer = zoomLayer.append("g").attr("class", "labels-layer pointer-events-none");
    const linksLayer = zoomLayer.append("g").attr("class", "links-layer pointer-events-none");
    const pinsLayer = zoomLayer.append("g").attr("class", "pins-layer");

    const projection = d3.geoAlbersUsa()
        .scale(1160)
        .translate([width * 0.48, height * 0.50]);

    const pathGenerator = d3.geoPath().projection(projection);

    mapState.svg = svg;
    mapState.zoomLayer = zoomLayer;
    mapState.statesLayer = statesLayer;
    mapState.labelsLayer = labelsLayer;
    mapState.linksLayer = linksLayer;
    mapState.pinsLayer = pinsLayer;
    mapState.projection = projection;

    const zoomBehavior = d3.zoom()
        // 允许点击时有少量抖动，不会被当成拖拽而吞掉 click
        .clickDistance(6)
        // 触屏：单指留给页面滚动，双指缩放/平移地图
        .filter(event => {
            if (event.type.startsWith("touch")) return event.touches && event.touches.length >= 2;
            return (!event.ctrlKey || event.type === "wheel") && !event.button;
        })
        .scaleExtent([1, 7.5])
        .translateExtent([[-120, -80], [width + 120, height + 80]])
        .on("start", () => hideMapTooltip())
        .on("zoom", (event) => {
            const { transform } = event;
            zoomLayer.attr("transform", transform);
            mapState.currentK = transform.k;
            const invScale = Math.pow(transform.k, -0.62);
            pinsLayer.selectAll("g.uni-pin")
                .attr("transform", d => `translate(${d.x.toFixed(1)}, ${d.y.toFixed(1)}) scale(${invScale.toFixed(3)})`);
            linksLayer.selectAll("line.pin-leader")
                .attr("stroke-width", (0.85 / transform.k).toFixed(2));
        });

    svg.call(zoomBehavior);
    mapState.zoomBehavior = zoomBehavior;

    // 鼠标离开地图区域 / 页面滚动时，隐藏悬浮卡片并清除行高亮
    const mapWrapper = document.getElementById("us-map-wrapper");
    mapWrapper.addEventListener("mouseleave", hideMapTooltip);
    window.addEventListener("scroll", hideMapTooltip, { passive: true });

    document.getElementById("map-zoom-in").addEventListener("click", () => {
        svg.transition().duration(320).call(zoomBehavior.scaleBy, 1.65);
    });
    document.getElementById("map-zoom-out").addEventListener("click", () => {
        svg.transition().duration(320).call(zoomBehavior.scaleBy, 0.6);
    });
    document.getElementById("map-zoom-reset").addEventListener("click", () => {
        focusMapRegion("ALL");
    });

    document.querySelectorAll(".map-focus-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            focusMapRegion(btn.dataset.focus);
        });
    });

    const topoSources = [
        "assets/vendor/us-states-10m.json",
        "https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json",
        "https://unpkg.com/us-atlas@3/states-10m.json"
    ];

    let usTopo = null;
    for (const url of topoSources) {
        try {
            const resp = await fetch(url);
            if (resp.ok) {
                usTopo = await resp.json();
                break;
            }
        } catch (err) {}
    }

    if (mapLoading) mapLoading.classList.add("hidden");

    if (usTopo) {
        const statesFeatures = topojson.feature(usTopo, usTopo.objects.states).features;

        statesLayer.selectAll("path.us-state")
            .data(statesFeatures)
            .enter()
            .append("path")
            .attr("class", "us-state")
            .attr("d", pathGenerator)
            .attr("data-state", d => FIPS_TO_STATE[String(d.id).padStart(2, "0")] || "");

        labelsLayer.selectAll("text.state-label")
            .data(statesFeatures.filter(d => {
                const code = FIPS_TO_STATE[String(d.id).padStart(2, "0")];
                return code && !SKIP_LABEL_STATES.has(code);
            }))
            .enter()
            .append("text")
            .attr("class", "state-label fill-slate-400/90 font-semibold text-[9px] tracking-wider")
            .attr("text-anchor", "middle")
            .attr("dy", "0.35em")
            .attr("x", d => {
                const c = pathGenerator.centroid(d);
                return isNaN(c[0]) ? -999 : c[0];
            })
            .attr("y", d => {
                const c = pathGenerator.centroid(d);
                return isNaN(c[1]) ? -999 : c[1];
            })
            .text(d => FIPS_TO_STATE[String(d.id).padStart(2, "0")]);
    }

    updateMapPins(appState.currentRows);
}

function focusMapRegion(region) {
    if (!mapState.svg || !mapState.zoomBehavior) return;
    const { width, height } = mapState;
    let transform = d3.zoomIdentity;

    if (region === "NE") {
        transform = d3.zoomIdentity.translate(-width * 2.15, -height * 0.65).scale(3.4);
    } else if (region === "CA") {
        transform = d3.zoomIdentity.translate(width * 0.12, -height * 0.72).scale(2.7);
    } else if (region === "GL") {
        transform = d3.zoomIdentity.translate(-width * 1.15, -height * 0.52).scale(2.5);
    } else if (region === "TX") {
        transform = d3.zoomIdentity.translate(-width * 0.78, -height * 1.15).scale(2.4);
    }

    mapState.svg.transition()
        .duration(520)
        .ease(d3.easeCubicOut)
        .call(mapState.zoomBehavior.transform, transform);
}

function computeNonOverlappingPositions(nodes) {
    nodes.sort((a, b) => a.item.rankCurrent - b.item.rankCurrent);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    nodes.forEach((node, idx) => {
        const angle = idx * goldenAngle;
        node.x = node.tx + Math.cos(angle) * 1.2;
        node.y = node.ty + Math.sin(angle) * 1.2;
    });

    const iterations = 65;
    const minW = 20;
    const minH = 14.5;

    for (let iter = 0; iter < iterations; iter++) {
        for (let i = 0; i < nodes.length; i++) {
            nodes[i].x += (nodes[i].tx - nodes[i].x) * 0.08;
            nodes[i].y += (nodes[i].ty - nodes[i].y) * 0.08;
        }

        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i];
                const b = nodes[j];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const overlapX = minW - Math.abs(dx);
                const overlapY = minH - Math.abs(dy);

                if (overlapX > 0 && overlapY > 0) {
                    if (overlapX < overlapY) {
                        const push = overlapX * 0.52 * (dx >= 0 ? 1 : -1);
                        a.x -= push;
                        b.x += push;
                    } else {
                        const push = overlapY * 0.52 * (dy >= 0 ? 1 : -1);
                        a.y -= push;
                        b.y += push;
                    }
                }
            }
        }
    }
    return nodes;
}

function updateMapPins(filteredItems) {
    mapState.currentFiltered = filteredItems;
    if (mapPinCountBadge) {
        mapPinCountBadge.textContent = `${filteredItems.length} 所`;
    }

    if (!mapState.projection || !mapState.pinsLayer) return;

    const activeStates = new Set(filteredItems.map(u => u.state));
    const totalBoardCount = RANKING_BOARDS[appState.activeBoard].items.length;
    const isFiltered = filteredItems.length < totalBoardCount;

    // 颜色由 CSS 类控制（随深/浅色主题切换）
    mapState.statesLayer.selectAll("path.us-state")
        .classed("is-selected", function () {
            return appState.selectedState !== "ALL" && this.getAttribute("data-state") === appState.selectedState;
        })
        .classed("is-active", function () {
            return isFiltered && activeStates.has(this.getAttribute("data-state"));
        });

    const rawNodes = [];
    filteredItems.forEach(item => {
        const coords = mapState.projection([item.lng, item.lat]);
        if (coords && !isNaN(coords[0]) && !isNaN(coords[1])) {
            rawNodes.push({
                item,
                tx: coords[0],
                ty: coords[1],
                x: coords[0],
                y: coords[1]
            });
        }
    });

    const nodes = computeNonOverlappingPositions(rawNodes);
    const invScale = Math.pow(mapState.currentK || 1, -0.62);

    const leaderLines = nodes.filter(d => Math.hypot(d.x - d.tx, d.y - d.ty) > 10);
    mapState.linksLayer.selectAll("line.pin-leader")
        .data(leaderLines, d => d.item.rowId)
        .join("line")
        .attr("class", "pin-leader")
        .attr("x1", d => d.tx.toFixed(1))
        .attr("y1", d => d.ty.toFixed(1))
        .attr("x2", d => d.x.toFixed(1))
        .attr("y2", d => d.y.toFixed(1))
        .attr("stroke-width", (0.85 / (mapState.currentK || 1)).toFixed(2));

    const pinGroups = mapState.pinsLayer.selectAll("g.uni-pin")
        .data(nodes, d => d.item.rowId)
        .join(
            enter => {
                const g = enter.append("g").attr("class", "uni-pin");
                g.append("rect").attr("rx", 4).attr("ry", 4);
                g.append("text")
                    .attr("text-anchor", "middle")
                    .attr("dy", "0.35em")
                    .attr("fill", "#ffffff")
                    .attr("font-weight", "700")
                    .attr("font-size", "9px")
                    .style("font-variant-numeric", "tabular-nums")
                    .style("pointer-events", "none");
                return g;
            },
            update => update,
            exit => exit.remove()
        );

    pinGroups
        .attr("transform", d => `translate(${d.x.toFixed(1)}, ${d.y.toFixed(1)}) scale(${invScale.toFixed(3)})`)
        .each(function (d) {
            const rankStr = String(d.item.rankCurrent);
            const boxW = rankStr.length >= 3 ? 23 : (rankStr.length === 2 ? 19 : 16);
            const boxH = 14;
            const fillCol = d.item.type === "私立" ? "#4f46e5" : "#059669";
            const isTop10 = d.item.rankCurrent <= 10;

            const g = d3.select(this).classed("is-top10", isTop10);
            g.select("rect")
                .attr("x", -boxW / 2)
                .attr("y", -boxH / 2)
                .attr("width", boxW)
                .attr("height", boxH)
                .attr("fill", fillCol);

            g.select("text").text(rankStr);
        })
        .on("mouseenter", function (event, d) {
            // 置顶当前色块。注意：只在不是最后一个子节点时移动，
            // 否则每次移动 DOM 都会重新触发 mouseenter，形成死循环并吞掉 click / mouseleave
            if (this.parentNode.lastChild !== this) this.parentNode.appendChild(this);
            if (IS_TOUCH_ONLY) return;
            showMapTooltip(event, d.item);
            setHoveredRow(d.item.rowId);
        })
        .on("mousemove", function (event) {
            if (!IS_TOUCH_ONLY) positionMapTooltip(event);
        })
        .on("mouseleave", function () {
            hideMapTooltip();
        })
        .on("click", function (event, d) {
            // 阻止事件冒泡到地图缩放/拖拽监听器，保持地图当前位置和缩放倍率完全不动
            event.stopPropagation();
            hideMapTooltip();
            jumpToRow(d.item.rowId, d.item);
        });
}

function showMapTooltip(event, item) {
    const diff = item.rankPrev - item.rankCurrent;
    let trendText = "较上年持平";
    if (diff > 0) trendText = `▲ 上升 ${diff} 位`;
    else if (diff < 0) trendText = `▼ 下降 ${Math.abs(diff)} 位`;

    const boardLabel = RANKING_BOARDS[appState.activeBoard].shortLabel;
    ttRankBadge.textContent = `${boardLabel} #${item.rankCurrent}（${trendText}）`;
    ttTypeBadge.textContent = item.type;
    ttTypeBadge.className = item.type === "私立"
        ? "px-1.5 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/35 text-indigo-200 border border-indigo-400/40"
        : "px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/35 text-emerald-200 border border-emerald-400/40";

    ttNameCn.textContent = `${item.nameCn}（${item.shortEn}）`;
    ttNameEn.textContent = item.fullEn;

    const profile = getUniversityCrossProfile(item.uid);
    const others = profile ? profile.records.filter(r => r.rank !== null && r.boardKey !== appState.activeBoard) : [];
    if (others.length > 0) {
        ttCrossSummary.textContent = "其他上榜：" + others.slice(0, 4).map(r => `${r.shortLabel}#${r.rank}`).join(" · ");
        ttCrossSummary.classList.remove("hidden");
    } else {
        ttCrossSummary.classList.add("hidden");
    }

    ttLocation.textContent = `📍 ${item.city}, ${item.state}`;

    mapTooltip.classList.remove("hidden");
    requestAnimationFrame(() => {
        mapTooltip.classList.remove("opacity-0");
    });
    positionMapTooltip(event);
}

function positionMapTooltip(event) {
    const offset = 14;
    const rect = mapTooltip.getBoundingClientRect();
    let left = event.clientX + offset;
    let top = event.clientY + offset;

    if (left + rect.width > window.innerWidth - 12) {
        left = event.clientX - rect.width - offset;
    }
    if (top + rect.height > window.innerHeight - 12) {
        top = event.clientY - rect.height - offset;
    }

    mapTooltip.style.left = `${Math.max(8, left)}px`;
    mapTooltip.style.top = `${Math.max(8, top)}px`;
}

const IS_TOUCH_ONLY = window.matchMedia("(hover: none)").matches;
let hoveredRowId = null;

function setHoveredRow(rowId) {
    if (hoveredRowId === rowId) return;
    clearHoveredRow();
    const row = document.getElementById(`row-${rowId}`);
    if (row) row.classList.add("bg-amber-50/90");
    hoveredRowId = rowId;
}

function clearHoveredRow() {
    if (!hoveredRowId) return;
    const row = document.getElementById(`row-${hoveredRowId}`);
    if (row) row.classList.remove("bg-amber-50/90");
    hoveredRowId = null;
}

function hideMapTooltip() {
    mapTooltip.classList.add("opacity-0");
    mapTooltip.classList.add("hidden");
    clearHoveredRow();
}

/**
 * 点击地图色块后平滑滚动跳转到下方表格对应高校行并脉冲高亮（地图视口保持静止）
 */
function jumpToRow(rowId, itemObj = null) {
    const row = document.getElementById(`row-${rowId}`);
    if (!row) return;

    // 平滑滚动：同时处理表格内部滚动容器与页面，使该行位于可视区中央
    row.scrollIntoView({ behavior: "smooth", block: "center" });

    // 触发醒目黄色脉冲高亮动画
    row.classList.remove("row-highlight-pulse");
    void row.offsetWidth;
    row.classList.add("row-highlight-pulse");

    if (itemObj) {
        showToast(`已定位至 #${itemObj.rankCurrent} ${itemObj.nameCn}（${itemObj.shortEn}）`);
    }
}

// =========================================================================
// 5. 跨榜单高校全景档案抽屉 (Cross-Ranking University Profile Drawer)
// =========================================================================
const drawerRoot = document.getElementById("profile-drawer-root");
const drawerBackdrop = document.getElementById("profile-drawer-backdrop");
const drawerPanel = document.getElementById("profile-drawer-panel");

function openProfileDrawer(uid) {
    const profile = getUniversityCrossProfile(uid);
    if (!profile) return;

    const { base, records } = profile;
    document.getElementById("drawer-type-badge").textContent = base.type;
    document.getElementById("drawer-type-badge").className = base.type === "私立"
        ? "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-500/35 text-indigo-200 border border-indigo-400/40"
        : "px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/35 text-emerald-200 border border-emerald-400/40";
    document.getElementById("drawer-location-text").textContent = `📍 ${base.city}, ${base.state}${STATE_NAMES[base.state] ? `（${STATE_NAMES[base.state]}）` : ""}`;
    document.getElementById("drawer-title-cn").textContent = `${base.nameCn}（${base.shortEn}）`;
    document.getElementById("drawer-title-en").textContent = base.fullEn;
    document.getElementById("drawer-official-link").href = base.url;
    document.getElementById("drawer-maps-link").href = buildGoogleMapsUrl(base);

    const rankedCount = records.filter(r => r.rank !== null).length;
    document.getElementById("drawer-ranked-count").textContent = `全览上榜 ${rankedCount} / 8 项`;

    const cardsHtml = records.map(rec => {
        const isCurrent = rec.boardKey === appState.activeBoard;
        if (rec.rank === null) {
            return `
                <div class="p-3 rounded-xl border border-slate-100 bg-slate-50/70 flex items-center justify-between opacity-65">
                    <div class="flex items-center gap-2.5">
                        <span class="text-base">${rec.icon}</span>
                        <span class="text-xs font-semibold text-slate-600">${rec.label}</span>
                    </div>
                    <span class="text-xs text-slate-400">未进入本榜单收录区间</span>
                </div>
            `;
        }

        const diff = rec.prev - rec.rank;
        let diffBadge = `<span class="text-[11px] text-slate-400 font-semibold">- 持平</span>`;
        if (diff > 0) diffBadge = `<span class="text-[11px] text-emerald-600 font-bold">▲ ${diff}</span>`;
        else if (diff < 0) diffBadge = `<span class="text-[11px] text-rose-600 font-bold">▼ ${Math.abs(diff)}</span>`;

        return `
            <button 
                type="button" 
                onclick="jumpFromDrawerToBoard('${rec.boardKey}', '${uid}')"
                class="w-full text-left p-3.5 rounded-xl border ${isCurrent ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500/30' : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-blue-50/20'} transition flex items-center justify-between gap-3 group"
            >
                <div class="flex items-center gap-3">
                    <span class="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100 flex items-center justify-center text-base transition">${rec.icon}</span>
                    <div>
                        <div class="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
                            <span>${rec.label}</span>
                            ${isCurrent ? '<span class="text-[10px] px-1.5 py-px rounded bg-blue-600 text-white font-semibold">当前视图</span>' : ''}
                        </div>
                        ${rec.subName ? `<div class="text-[11px] text-slate-500 mt-0.5">${rec.subName}</div>` : ''}
                    </div>
                </div>
                <div class="text-right tabular-nums shrink-0">
                    <div class="text-base sm:text-lg font-extrabold text-slate-900">#${rec.rank}</div>
                    <div class="flex items-center justify-end gap-1.5">
                        ${diffBadge}
                        <span class="text-[11px] text-slate-400">(上年${rec.prev})</span>
                    </div>
                </div>
            </button>
        `;
    }).join("");

    document.getElementById("drawer-rankings-grid").innerHTML = cardsHtml;

    drawerRoot.classList.remove("hidden");
    requestAnimationFrame(() => {
        drawerBackdrop.classList.remove("opacity-0");
        drawerPanel.classList.remove("translate-x-full");
    });
}

function closeProfileDrawer() {
    drawerBackdrop.classList.add("opacity-0");
    drawerPanel.classList.add("translate-x-full");
    setTimeout(() => {
        drawerRoot.classList.add("hidden");
    }, 260);
}

function jumpFromDrawerToBoard(boardKey, uid) {
    closeProfileDrawer();
    resetAllFilters(false);
    switchBoard(boardKey, true);
    setTimeout(() => {
        jumpToRow(`${boardKey}-${uid}`);
    }, 120);
}

document.getElementById("close-drawer-btn").addEventListener("click", closeProfileDrawer);
drawerBackdrop.addEventListener("click", closeProfileDrawer);

// =========================================================================
// 6. 多校横向对比功能 (最多勾选 4 所院校)
// =========================================================================
function toggleCompareUniversity(uid, checkboxEl) {
    const idx = appState.compareList.indexOf(uid);
    if (idx > -1) {
        appState.compareList.splice(idx, 1);
    } else {
        if (appState.compareList.length >= 4) {
            if (checkboxEl) checkboxEl.checked = false;
            showToast("最多支持同时横向对比 4 所院校");
            return;
        }
        appState.compareList.push(uid);
    }
    updateCompareFloatingBar();
    renderTable();
}

function updateCompareFloatingBar() {
    const bar = document.getElementById("compare-floating-bar");
    const countEl = document.getElementById("compare-count");
    const pillsEl = document.getElementById("compare-selected-pills");
    const openBtn = document.getElementById("open-compare-modal-btn");

    countEl.textContent = appState.compareList.length;

    if (appState.compareList.length === 0) {
        bar.classList.add("hidden");
        return;
    }

    bar.classList.remove("hidden");
    openBtn.disabled = appState.compareList.length < 2;

    pillsEl.innerHTML = appState.compareList.map(uid => {
        const base = UNI_MASTER[uid];
        return `
            <span class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 text-white text-xs font-medium">
                <span>${base.shortEn}</span>
                <button type="button" onclick="toggleCompareUniversity('${uid}', null)" class="text-slate-300 hover:text-rose-300 ml-0.5 font-bold" title="移除">×</button>
            </span>
        `;
    }).join("");
}

function openCompareModal() {
    if (appState.compareList.length < 2) {
        showToast("请至少勾选 2 所院校进行横向对比");
        return;
    }

    const profiles = appState.compareList.map(uid => getUniversityCrossProfile(uid));
    const headerCols = profiles.map(p => `
        <th class="p-3.5 bg-slate-50 border-b border-l border-slate-200 min-w-[175px] align-top">
            <div class="text-sm font-bold text-slate-900">${p.base.nameCn}</div>
            <div class="text-xs text-slate-500 mt-0.5">${p.base.shortEn}</div>
            <div class="mt-2 flex items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[11px] font-semibold ${p.base.type === '私立' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}">${p.base.type}</span>
                <span class="text-[11px] text-slate-500">${p.base.city}, ${p.base.state}</span>
            </div>
        </th>
    `).join("");

    const boardRows = Object.values(RANKING_BOARDS).map(board => {
        const cells = profiles.map(p => {
            const rec = p.records.find(r => r.boardKey === board.key);
            if (!rec || rec.rank === null) {
                return `<td class="p-3 border-b border-l border-slate-100 text-center text-xs text-slate-400">—</td>`;
            }
            const diff = rec.prev - rec.rank;
            let diffHtml = `<span class="text-[11px] text-slate-400">-</span>`;
            if (diff > 0) diffHtml = `<span class="text-[11px] text-emerald-600 font-bold">▲${diff}</span>`;
            else if (diff < 0) diffHtml = `<span class="text-[11px] text-rose-600 font-bold">▼${Math.abs(diff)}</span>`;

            const isTop10 = rec.rank <= 10;
            return `
                <td class="p-3 border-b border-l border-slate-100 text-center tabular-nums ${isTop10 ? 'bg-amber-50/40' : ''}">
                    <span class="text-base font-extrabold ${isTop10 ? 'text-amber-900' : 'text-slate-900'}">#${rec.rank}</span>
                    <span class="ml-1">${diffHtml}</span>
                    <div class="text-[10px] text-slate-400">上年 #${rec.prev}</div>
                </td>
            `;
        }).join("");

        return `
            <tr>
                <td class="p-3 border-b border-slate-100 font-semibold text-xs text-slate-700 bg-slate-50/60 whitespace-nowrap">
                    ${board.icon} ${board.label}
                </td>
                ${cells}
            </tr>
        `;
    }).join("");

    document.getElementById("compare-modal-body").innerHTML = `
        <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left border-collapse">
                <thead>
                    <tr>
                        <th class="p-3.5 bg-slate-100 border-b border-slate-200 text-xs font-bold text-slate-600 w-44">评估榜单维度</th>
                        ${headerCols}
                    </tr>
                </thead>
                <tbody>
                    ${boardRows}
                </tbody>
            </table>
        </div>
    `;

    document.getElementById("compare-modal-root").classList.remove("hidden");
}

function closeCompareModal() {
    document.getElementById("compare-modal-root").classList.add("hidden");
}

document.getElementById("clear-compare-btn").addEventListener("click", () => {
    appState.compareList = [];
    updateCompareFloatingBar();
    renderTable();
});
document.getElementById("open-compare-modal-btn").addEventListener("click", openCompareModal);
document.getElementById("close-compare-modal-btn").addEventListener("click", closeCompareModal);
document.getElementById("compare-modal-backdrop").addEventListener("click", closeCompareModal);

// =========================================================================
// 7. 导出 CSV 与复制直达链接功能
// =========================================================================
document.getElementById("export-csv-btn").addEventListener("click", () => {
    if (!appState.currentRows || appState.currentRows.length === 0) {
        showToast("当前表格为空，无法导出");
        return;
    }
    const board = RANKING_BOARDS[appState.activeBoard];
    const headers = ["当前排名", "上一年排名", "排名变化", "中文名称", "英文简称", "英文全称", "城市", "州/地区", "私立/公立", "官方网站", "Google Maps"];
    const csvLines = [headers.join(",")];

    appState.currentRows.forEach(r => {
        const diff = r.rankPrev - r.rankCurrent;
        const diffStr = diff > 0 ? `+${diff}` : String(diff);
        const row = [
            r.rankCurrent,
            r.rankPrev,
            diffStr,
            `"${r.nameCn.replace(/"/g, '""')}"`,
            `"${r.shortEn.replace(/"/g, '""')}"`,
            `"${r.fullEn.replace(/"/g, '""')}"`,
            `"${r.city}"`,
            `"${r.state}"`,
            `"${r.type}"`,
            `"${r.url}"`,
            `"${buildGoogleMapsUrl(r)}"`
        ];
        csvLines.push(row.join(","));
    });

    const blob = new Blob(["\uFEFF" + csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `USNews_${board.key}_rankings.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`已导出「${board.label}」共 ${appState.currentRows.length} 条记录`);
});

document.getElementById("share-link-btn").addEventListener("click", () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#${appState.activeBoard}`;
    const tempInput = document.createElement("input");
    tempInput.value = shareUrl;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand("copy");
        showToast(`已复制直达链接：#${appState.activeBoard}`);
    } catch (e) {
        showToast("链接已更新至浏览器地址栏");
    }
    document.body.removeChild(tempInput);
});

// =========================================================================
// 8. 筛选器与导航事件绑定
// =========================================================================
function setRangeSelection(rangeVal, shouldRender = true) {
    appState.selectedRange = rangeVal;
    rangeButtons.forEach(btn => {
        if (btn.dataset.range === rangeVal) {
            btn.classList.remove("bg-slate-100", "text-slate-600", "bg-amber-50", "text-amber-800", "font-medium");
            btn.classList.add("bg-blue-600", "text-white", "font-semibold");
        } else {
            btn.classList.remove("bg-blue-600", "text-white", "font-semibold");
            if (btn.dataset.range === "T14") {
                btn.classList.add("bg-amber-50", "text-amber-800", "font-medium");
            } else {
                btn.classList.add("bg-slate-100", "text-slate-600", "font-medium");
            }
        }
    });
    if (shouldRender) renderTable();
}

// 趋势按钮：每次整体重设 className，避免增删 class 时颜色类互相冲突
const TREND_BASE = "trend-btn shrink-0 whitespace-nowrap px-2.5 py-1.5 sm:py-1 rounded-lg text-xs transition";
const TREND_IDLE = {
    ALL: "font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/70",
    UP: "font-medium bg-green-50 text-green-700 border border-green-200/70 hover:bg-green-100/70",
    DOWN: "font-medium bg-red-50 text-red-700 border border-red-200/70 hover:bg-red-100/70",
    SAME: "font-medium bg-slate-100 text-slate-600 hover:bg-slate-200/70"
};
function applyTrendButtonStyles() {
    trendButtons.forEach(btn => {
        const key = btn.dataset.trend;
        btn.className = `${TREND_BASE} ${key === appState.selectedTrend ? "active font-semibold bg-slate-800 text-slate-50" : TREND_IDLE[key]}`;
    });
}

function resetAllFilters(shouldRender = true) {
    appState.selectedState = "ALL";
    appState.selectedType = "ALL";
    appState.selectedRange = "ALL";
    appState.selectedTrend = "ALL";
    appState.searchQuery = "";
    appState.sortBy = "rank";
    appState.sortOrder = "asc";

    stateSelect.value = "ALL";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");

    typeButtons.forEach(btn => {
        if (btn.dataset.type === "ALL") {
            btn.classList.add("bg-white", "text-slate-900", "shadow-sm", "font-semibold");
            btn.classList.remove("text-slate-600", "font-medium");
        } else {
            btn.classList.remove("bg-white", "text-slate-900", "shadow-sm", "font-semibold");
            btn.classList.add("text-slate-600", "font-medium");
        }
    });

    setRangeSelection("ALL", false);

    appState.selectedTrend = "ALL";
    applyTrendButtonStyles();

    updateSortIcons();
    if (shouldRender) renderTable();
}

primaryTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const target = tab.dataset.primary;
        if (target === "undergrad") {
            const nextKey = UNDERGRAD_KEYS.includes(appState.activeBoard) ? appState.activeBoard : "cs";
            switchBoard(nextKey, true);
        } else {
            switchBoard(target, true);
        }
    });
});

subTabs.forEach(st => {
    st.addEventListener("click", () => {
        switchBoard(st.dataset.sub, true);
    });
});

stateSelect.addEventListener("change", (e) => {
    appState.selectedState = e.target.value;
    renderTable();
});

typeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        appState.selectedType = btn.dataset.type;
        typeButtons.forEach(b => {
            b.classList.remove("bg-white", "text-slate-900", "shadow-sm", "font-semibold");
            b.classList.add("text-slate-600", "font-medium");
        });
        btn.classList.add("bg-white", "text-slate-900", "shadow-sm", "font-semibold");
        btn.classList.remove("text-slate-600", "font-medium");
        renderTable();
    });
});

rangeButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        setRangeSelection(btn.dataset.range, true);
    });
});

trendButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        appState.selectedTrend = btn.dataset.trend;
        applyTrendButtonStyles();
        renderTable();
    });
});

sortHeaders.forEach(th => {
    th.addEventListener("click", () => {
        const field = th.dataset.sort;
        if (appState.sortBy === field) {
            appState.sortOrder = appState.sortOrder === "asc" ? "desc" : "asc";
        } else {
            appState.sortBy = field;
            appState.sortOrder = "asc";
        }
        updateSortIcons();
        renderTable();
    });
});

searchInput.addEventListener("input", (e) => {
    appState.searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", appState.searchQuery.length === 0);
    renderTable();
});

clearSearchBtn.addEventListener("click", () => {
    appState.searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    searchInput.focus();
    renderTable();
});

resetFiltersBtn.addEventListener("click", () => resetAllFilters(true));
emptyResetBtn.addEventListener("click", () => resetAllFilters(true));

window.addEventListener("hashchange", () => {
    const hashKey = window.location.hash.replace("#", "").trim().toLowerCase();
    if (RANKING_BOARDS[hashKey] && hashKey !== appState.activeBoard) {
        switchBoard(hashKey, false);
    }
});

// 深色 / 浅色主题切换（默认深色，记忆用户选择）
function syncThemeMeta() {
    const isDark = document.documentElement.classList.contains("dark");
    document.getElementById("meta-theme-color").setAttribute("content", isDark ? "#0b1120" : "#0f172a");
}
document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const isDark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("usuniv-theme", isDark ? "dark" : "light"); } catch (e) {}
    syncThemeMeta();
});
syncThemeMeta();

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeProfileDrawer();
        closeCompareModal();
    }
});

// =========================================================================
// 9. 应用启动初始化
// =========================================================================
function bootstrapApp() {
    UNDERGRAD_KEYS.forEach(k => {
        const countEl = document.getElementById(`sub-count-${k}`);
        if (countEl && RANKING_BOARDS[k]) {
            countEl.textContent = RANKING_BOARDS[k].items.length;
        }
    });

    const initialHash = window.location.hash.replace("#", "").trim().toLowerCase();
    const startBoard = RANKING_BOARDS[initialHash] ? initialHash : "national";

    updateSortIcons();
    switchBoard(startBoard, false);
    initUSMap();
}

bootstrapApp();
