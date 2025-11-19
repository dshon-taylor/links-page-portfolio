// Add links to appropriate sections below
// Do not neccessarily need to be in alphabetical order here, as they will be sorted later

const allLinks = [
    // Links from A
    { name: 'ABCorp (CCS) Supply Orders', url: 'https://abcorp.atlassian.net/servicedesk/customer/portals' },
    { name: 'ADP Payroll', url: 'https://workforcenow.adp.com/workforcenow/login.html', linkTypes: ['hr'] },
    { name: 'Akcelerant', url: 'https://lms-afc314977104.temenoscloudna.com/LMS/Session/Login.aspx?Redirected=1&DialerMode=&MaximizeWindow=&Msg=&IsExpiration=yes', related: ['Temenos'] },
    { name: 'Akuvo', url: 'https://aplusfcu.akuvo.ai/home' },
    { name: 'Alacriti Orbipay', url: 'https://ums.orbipay.com/umsui/#/login?app_id=4&partnerKey=aplusfederalcumain' },
    { name: 'ALM First', url: 'https://portal.almfirst.com/Account/Login?ReturnUrl=%2F' },
    { name: "America's Credit Unions", url: 'https://www.americascreditunions.org/' },
    { name: 'Appraisal MC', url: 'https://appraisalmc.myvalutrac.com/', linkTypes: ['lending'] },
    { name: 'ARCU', url: 'https://arcu.aplusfcu.local/ARCU/Portal/Home', linkTypes: ['retail'] },
    { name: 'Ascensus', url: 'https://signon.ascensus.com/', linkTypes: ['retail'] },
    { name: 'Auto Count', url: 'https://www.autocount.com/', linkTypes: ['lending'] },
    { name: 'Authorize.net', url: 'https://login.authorize.net/?cobrand=anet', linkTypes: ['lending'] },
    { name: 'Axiom', url: 'https://aplusfcu.axiom.cloud/', addInfo: 'Open in Microsoft Edge broswer' },

    // Links from B
    { name: 'Balance', url: 'https://aplusfcu.org/guidance/balance', linkTypes: ['retail'] },
    { name: 'Bell County Probate Court', url: 'https://www.bellcountytx.com/county_government/county_courts/court_at_law_1/probate_court/index.php' },
    { name: 'Bill Pay Demo', url: 'https://www.billpaysite.com/demov3/root/interactivedemo?loginid=4&instid=80109' },
    { name: 'Boon Chapman', url: 'https://flextogo.wealthcareportal.com/', linkTypes: ['hr'], related: ['FSA'] },

    // Links from C
    { name: 'C3 Financial', url: 'https://c3financial.logicpath.com/clientsso/b49475e7-dc0a-4da3-aa7a-8afdb2add1d0', linkTypes: ['retail'] },
    { name: 'Canva', url: 'https://www.canva.com/' },
    { name: 'Capital Printing-Forms', url: 'https://capitalprintingco.com/forms/' },
    { name: 'Card@once', url: 'https://cardatonce.eftsource.com/Home/Login', linkTypes: ['retail'], related: ['Elan', 'Debit'] },
    { name: 'CarFax', url: 'https://www.carfaxbig.com/home/credit-union', linkTypes: ['lending'] },
    { name: 'CenterPoint', url: 'https://centerpoint.alliedsolutions.net/Account', linkTypes: ['lending'] },
    { name: 'CFM Login', url: 'https://cfm:8443/cfms4/', linkTypes: ['retail'] },
    { name: 'ClearCompany', url: 'https://aplusfcu.clearcompany.com/', linkTypes: ['hr'], related: ['Recruiting', 'careers'] },
    { name: 'ClickSwitch', url: 'https://aplusfcu.clickswitch.com/Account/Login?ReturnUrl=%2FAdmin%2FHome%2FInstitutionHome%2F2335#/Client2Login', linkTypes: ['retail'] },
    { name: 'Command Web (Security)', url: 'https://marchcommand.aplusfcu.local/web/' },
    { name: 'Connections Online', url: 'https://col.connectionsonline.net/Login.aspx?ReturnUrl=%2f' },
    { name: 'Cornerstone League', url: 'https://www.cornerstoneleague.coop/home', linkTypes: ['retail'] },
    { name: 'ConServe', url: 'https://www.evokepay.com/payconserve/login' },
    { name: 'Corporate One', url: 'https://www.corporateone.coop/' },
    { name: 'CSI Watchdog', url: 'https://watchdogelite.csiweb.com/', linkTypes: ['lending','retail'] },
    { name: 'CU Policy Pro', url: 'https://aplusfcu.cupolicypro.com/admin/login.php?return_to=%2F' },
    { name: 'CU Web Training', url: 'https://cuwebtraining.com/user-portal', related: ['Credit Union Web Training'] },
    { name: 'CUES.org', url: 'https://www.cues.org/', related: ['Credit Union Executives Society', 'CU Management'] },
    { name: 'CUNA TruStage', url: 'https://federation.trustage.com/as/authorization.oauth2?response_type=code&client_id=3ee16ad0-6f17-48e1-b567-c955c82ca939&redirect_uri=https%3A%2F%2Fwww.trustage.com%2Fidentity%2Fsignin&scope=TruStage%20openid%20profile%20email&state=viJAmVE0YZsN0itJjScohmwwqZcg7nz4kXEA_eS4xljS2fsWCmjfHNR-drgz9MGiqlHCip6bA8AShjjMj0ynvcrkcWNWc1W9-8W3ie8njV1GHHgwu49-jQS64-WuPjOjHGB8ybcZVhPvYU2d4VHaBu5UYB5SGBq-7HmUVTDG971ijZ5kCH296AnbA5EEoxtet2cD8S_mquXdlbmuzNgCwlL2qZgeYFeU7jWti5AW7TjK_F1eY2T3DP94bWrCKchbaX3oirSvrJvbIr7TVYG3RmgCpR_ctKyvP1YyY7sfUNu4IOWfKBXNLUvByf_wJEFmrbAMekoj7hodydk_LPJ7GMSdcNC-E0Vxy-sOfUkr6gNKv7h5eGBn42vywCdj8guldQWLhojcAH1_MMtDEzuUvTrGyB2ivPEilN6-k7F4hECPA8B3ymVQo5fsPmuxwefm&nonce=c3a90e67-a4cd-4733-a469-5fee5e33d51d', linkTypes: ['lending', 'retail'] },
    { name: 'CUOnline | NCUA', url: 'https://cuonline.ncua.gov/login' },

    // Links from D
    { name: 'Data Verify', url: 'https://www.dataverify.com/' },
    { name: 'Dealer Track', url: 'https://signin.coxautoinc.com/authorize/?state=bHp5OGthaFcxWXJKaXNIYzN2K1VER0tPbGJyZmZGTG1sSTlRU0tiWk1BSGRad2NqWUFJSzlGbmM0SWNnNmJ3Yg&client_id=46127dba4e524814b4fb0cdd8b7dec66&redirect_uri=https%3A%2F%2Fauthorize.coxautoinc.com%2Foauth2%2Fv1%2Fauthorize%2Fcallback&response_type=code&display=page&scope=openid', linkTypes: ['lending'] },
    { name: 'Delta Dental', url: 'https://www1.deltadentalins.com/', linkTypes: ['hr'] },
    { name: 'Demo LPQ', url: 'https://demo.loanspq.com/login.aspx?enc2=lqc_NUOh2_sZoFnhMuzKAiuDjxZG8O04St2Hlzvvbvs', linkTypes: ['lending'] },
    { name: 'Diebold Direct', url: 'https://shop.dieboldnixdorf.com/' },
    { name: 'Docusign', url: 'https://account.docusign.com/#/username', linkTypes: ['lending'] },
    { name: 'Docutector', url: 'https://www.docutector.com/contents.asp', linkTypes: ['retail'] },
    { name: 'DRN', url: 'https://client.drndata.com/#/login', related: ['Digital Recognition Network'] },
    { name: 'DTS', url: 'https://dts/CentrixDTS', linkTypes: ['retail'] },
    
    // Links from E
    { name: 'Elan', url: 'https://clientaccess.elanfinancialservices.com/clientCommunicationSite/login.do', linkTypes: ['retail', 'lending'], related: ['Credit cards'] },
    { name: 'EmpiRX', url: 'https://portal.myempirxhealth.com/', linkTypes: ['hr'], related: ['Pharmacy'] },
    { name: 'Ensenta', url: 'https://smartpay.ensenta.com', related: ['Jack Henry Ensenta EZAdmin'] },
    { name: 'eOscar', url: 'https://e-oscar-web.net', linkTypes: ['lending'] },
    { name: 'E-Prepare/E-Record', url: 'https://ep4.ingeo.com/Login.aspx', linkTypes: ['lending'] },
    { name: 'Equifax', url: ' https://cloud.eport.equifax.com/', linkTypes: ['lending'] },
    { name: 'Experian', url: 'https://experian.com/access/login.html?fromURI=https%3A%2F%2Fauth-nab.secure.experian.com%2Fapp%2Fexperiannorthamerica_smeportal_1%2Fexk94dufnf5dr3THm0x7%2Fsso%2Fsaml%3FRelayState%3DbnNfcG9saWN5PW9rdGEtYWNjZXNzLWFjdABodHRwczovL2dhdGV3YXkuc2VjdXJlLmV4cGVyaWFuLmNvbS9hY2Nlc3MvbG9naW4uZG8%253D', linkTypes: ['lending'] },

    // Links from F
    { name: 'Factual Data', url: 'https://www.factualdata.com/', linkTypes: ['lending'] },
    { name: 'Fannie Mae', url: 'https://singlefamily.fanniemae.com/' },
    { name: 'FedEx', url: 'https://www.fedex.com/en-us/home.html' },
    { name: 'FHLB Dallas Home', url: 'https://www.fhlb.com/', linkTypes: ['lending'], related:['First Home Loan Bank Dallas'] },
    { name: 'First Close', url: 'https://firstclose.com/', linkTypes: ['lending'] },
    { name: 'Five9', url: 'https://app-scl.five9.com/clients/agent/index.html', linkTypes: ['retail'] },
    { name: 'Freddie Mac', url: 'https://sf.freddiemac.com/' },
    { name: 'Fresh Service', url: 'https://aplusfcu.freshservice.com/support/home', linkTypes: ['lending', 'retail'], related: ['Help Desks', 'IT'] },
    { name: 'FIS eAccess', url: 'https://www.efunds.com/siteminderagent/forms/DynamicRetry.fcc?TYPE=100663297&REALMOID=06-1e4c70e5-d8a0-4912-8e26-c5349c8daf12&GUID=&SMAUTHREASON=0&METHOD=GET&SMAGENTNAME=-SM-d5%2bUhmTsb%2bs76Un7EtmJmf3JgjNm05KxMDJgirpa3gAEAlWOF4oYpwZC8VVnsu8n&TARGET=-SM-https%3a%2f%2fwww%2eefunds%2ecom%2f' },
    { name: 'FIS Penley', url: 'https://login.fisglobal.com/idp/APlusFCU_26550/?ClientID=my' },

    // Links from H
    { name: 'Hays County Probate Court', url: 'https://www.hayscountytx.gov/county-clerk/courts-division#:~:text=Probate%20%26%20Guardianship' },
    { name: 'Harland Clarke', url: 'https://www.harlandclarke.com/', linkTypes: ['retail'] },

    // Links from I
    { name: 'Iconex', url: 'https://www.iconexstore.com/portal_en_us/customer/account/login/' },
    { name: 'ID Checking Guide', url: 'https://www.docutector.com/idcheckingguide/', linkTypes: ['retail', 'lending']},
    { name: 'IDS', url: 'https://www.idsdoc.com/net/start/login.aspx', linkTypes: ['lending', 'retail'] },
    { name: 'InfoSight', url: 'https://cornerstone.leagueinfosight.com/' },
    { name: 'iPay Portal/Bill Pay', url: 'https://www.jhaipayportal.com/Home/Login', linkTypes: ['retail'] },
    { name: 'IQQ', url: 'https://iqq.alliedsolutions.net/iQQ/Login/Login', linkTypes: ['lending'], related: ['Allied Solutions', 'Centerpoint', 'Center Point'] },
    { name: 'IRS.gov', url: 'https://www.irs.gov/', linkTypes: ['retail'] },

    // Links from J
    { name: 'Jack Henry for Clients Portal', url: 'https://www.jackhenry.com/for-clients' },
    { name: 'Jack Henry University', url: 'https://jha.csod.com/ui/lms-learner-home/home?tab_page_id=-200300006&tab_id=-1' },
    { name: 'JD Power', url: 'https://www.jdpower.com/', linkTypes: ['lending'] },
    { name: 'JIRA', url: 'https://start.atlassian.com/' },

    // Links from K
    { name: 'KOS - Knight Office Solutions', url: 'https://www1.knightoffice.com/einfo/Gateway/Login?ReturnUrl=%2feinfo%2fGateway%2f' },

    // Links from L
    { name: 'Lanvera', url: 'https://portalr2.lanvera.com/LV2/Login.aspx' },
    { name: 'Lereta', url: 'https://www.leretanet.com/login.aspx?ReturnUrl=%2fdefault.aspx', linkTypes: ['lending'] },
    { name: 'Lexis Nexis (Accurint)', url: 'https://www.accurint.com/', linkTypes: ['lending'] },
    { name: 'Lifecycle Management Suite By Temenos', url: 'https://lms-afc314977104.temenoscloudna.com/LMS/Session/Login.aspx?Redirected=1&DialerMode=&MaximizeWindow=&Msg=You%20have%20successfully%20logged%20off&IsExpiration=', linkTypes: ['lending'] },
    { name: 'LoanStreet', url: 'https://app.loan-street.com/', linkTypes: ['lending'] },
    { name: 'Loomis', url: 'https://loomisdirect.loomisusa.com/apps/', linkTypes: ['retail'] },
    { name: 'Lovemycreditunion.org', url: 'https://rewards.lovemycreditunion.org/', linkTypes: ['hr'], related: ['benefits'] },
    { name: 'Luminaire Health', url: 'https://web9.trustmarkcompanies.com/apps/um/login/hb_login.jsp?t_eventcode=1001', linkTypes: ['hr'], related: ['Healthcare'] },

    // Links from M
    { name: 'MANTL', url: 'https://console.mantl.com/auth/login' },
    { name: 'Maple Street (Cornerstone Advisors)', url: 'https://contracts.maplestreetinc.com/' },
    { name: 'Medallia', url: 'https://mlg1.medallia.com/aplusfcu/' },
    { name: 'Member Surveys', url: 'https://mlg1.medallia.com/aplusfcu/' },
    { name: 'Member/Vendor Contact List', url: 'https://atlas.aplusfcu.org/mlink/file/NzMyMQ?type=attachment', linkTypes: ['retail'] },
    { name: 'Meridian Link', url: 'https://cs.loanspq.com/', linkTypes: ['lending'] },
    { name: 'Meridianlink Consumer', url: 'https://cs.loanspq.com/login.aspx?enc2=36aNbmudSLCCMdjJoYQn6iT9nG7GRjqBbkIAMYcy9aM', linkTypes: ['lending'], related: ['Meridian Link, LPQ'] },
    { name: 'Meridianlink Mortgage', url: 'https://secure.mortgage.meridianlink.com/website/index.aspx?ReturnUrl=%2f', linkTypes: ['lending'], related: ['Meridian Link, LQB'] },
    { name: 'Moneygram Prime Link', url: 'https://plportal.moneygram.com/', linkTypes: ['retail'] },
    { name: 'Mood Texas - Harmony Player', url: 'https://harmony.moodmedia.com/login', linkTypes: ['retail'], related: ['music'] },

    // Links from N
    { name: 'Nation Sprint', url: 'https://www.nationsprint.com/' },
    { name: 'nCino', url: 'https://bankr.cloudforce.com/' },
    { name: 'NCUA', url: 'https://ncua.gov/', linkTypes: ['retail'] },
    { name: 'NCR Atleos', url: 'https://mylogin.ncratleos.com/am/XUI/?realm=/ATMCO&spEntityID=https://myncr.ncratleos.com/frsp&goto=https://mylogin.ncratleos.com:443/am/saml2/continue/metaAlias/ATMCO/idp?secondVisitUrl%3D/am/SSOPOST/metaAlias/ATMCO/idp?ReqID%253D_0853b5a68c6a4e38936746d91ffad84ce1d2fd&AMAuthCookie=#login/' },
    { name: 'NICB', url: 'https://www.nicb.org/vincheck', linkTypes: ['lending'], related: ['National Insurance Crime Bureau'] },

    // Links from O
    { name: 'Office 365 (Microsoft)', url: 'https://www.office.com/', linkTypes: ['retail', 'lending'], related: ['Microsoft 365'] },
    { name: 'Office Depot', url: 'https://www.odpbusiness.com/', linkTypes: ['retail'], related: ['ODP', 'Supplies'] },
    { name: 'Omnilert', url: 'https://aplusfcu.omnilert.net/subscriber.php', related: ['Omni Alert', 'Emergency Notification'], linkTypes: ['hr'] },

    // Links from P
    { name: 'PACER', url: 'https://pacer.uscourts.gov/', related: ['Public Access to Court Electronic Records'] },
    { name: 'Passport Features (ICAO)', url: 'https://www.icao.int/about-icao/Pages/member-states.aspx', linkTypes: ['retail'] },
    { name: 'Power BI', url: 'https://app.powerbi.com/', related: ['Microsoft Office'] },

    // Links from Q
    { name: 'Q2 Copilot', url: 'https://q2copilot.q2ebanking.com/', linkTypes: ['retail'] },
    { name: 'Q2 Customer Portal', url: 'https://q2.force.com/customerportal/s/login/' },

    // Links from R
    { name: 'RDN - Recovery Database Network', url: 'https://secureauth.recoverydatabase.net/public/login', related: ['Recovery Database Network', 'Repossession'] },
    { name: 'Remit Plus', url: 'https://www.remitplusexpress.com/login.aspx' },
    { name: 'Refund Plus', url: 'https://refundplus.alliedsolutions.net/account/login', linkTypes: ['lending'] },
    { name: 'Route One', url: 'https://www.routeone.net/Web/BIServlet?captiveId=ROUTEONE', linkTypes: ['lending'], related: ['Route 1', 'Routet1'] },
    { name: 'RPS', url: 'http://www.rpstitle.com/', linkTypes: ['lending'] },

    // Links from S
    { name: 'SalvageDB', url: 'https://www.salvagedb.com/', linkTypes: ['lending'] },
    { name: 'SAP Concur', url: 'https://www.concursolutions.com/', linkTypes: ['retail', 'lending'], related: ['Accounting', 'Expense Reports', 'Mileage'] },
    { name: 'Social Security Administration', url: 'https://www.ssa.gov/', linkTypes: ['retail'] },
    { name: 'Sonic Boom', url: 'https://app.sbwell.com/auth', linkTypes: ['hr'], related: ['Sonicboom Wellness', 'Wellness Website', 'Living Well'] },
    { name: 'SPV Calculator', url: 'https://www.txdmv.gov/standard-presumptive-calculator', linkTypes: ['lending'] },
    { name: 'StampeSource', url: 'https://www.stampesource.com/Saba/Web_wdk/NA10P1PRD044/index/prelogin.rdf?spfUrl=%2FSaba%2FWeb_spf%2FNA10P1PRD044%2Fapp%2Fdashboard', linkTypes: ['retail'] },
    { name: 'Superior Vision', url: 'https://superiorvision.com/', linkTypes: ['hr'], related: ['insurance'] },
    { name: 'Symitar eDocs', url: 'https://learnmore.symitar.com/login/login.aspx?ReturnUrl=%2fedocs%2f' },

    // Links from T
    { name: 'The Standard', url: 'http://www.standard.com/retirement', linkTypes: ['hr'], related: ['401k'] },
    { name: 'Texas Comptroller', url: 'https://comptroller.texas.gov/', related: ['TX Comptroller'] },
    { name: 'Texas DMV', url: 'https://www.txdmv.gov/', linkTypes: ['lending'], related: ['Texas Department of Motor Vehicles', 'Auto', 'TxDMV'] },
    { name: 'Texas Parks & Wildlife', url: 'https://tpwd.texas.gov/', related: ['TX Parks & Wildlife','TX Park & Wildlife','Texas Park & Wildlife','TPWD'] },
    { name: 'Texas Secretary of State', url: 'https://www.sos.state.tx.us/', related: ['TX Secretary of State', 'TX SOS'] },
    { name: 'Transaction Express', url: 'https://vt.transactionexpress.com/Default.aspx?ReturnUrl=%2f' },
    { name: 'TransUnion Direct', url: 'https://direct.transunion.com' },
    { name: 'TranZact', url: 'https://login.tranzact.org/account/Login', linkTypes: ['retail'] },
    { name: 'Travis County Probate Court', url: 'https://countyclerk.traviscountytx.gov/court-data/' },
    { name: 'TreasuryDirect.gov', url: 'https://treasurydirect.gov/', linkTypes: ['retail'] },
    { name: 'Treasury Check Verification', url: 'https://tcvs.fiscal.treasury.gov/', linkTypes: ['retail'] },
    { name: 'TurboTax (Discount)', url: 'http://turbotax.intuit.com/affiliate/lmcuremp', linkTypes: ['hr'], related: ['Taxes'] },
    { name: 'TXDOT VTR', url: 'https://mvinet.txdmv.gov/', linkTypes: ['lending'], related: ['Texas Department of Transportation', 'Texas Department of Motor Vehicles', 'TxDMV'] },

    // Links from U
    { name: 'UKG Analytics & Scheduler', url: 'https://fmsiportal.com/Authenticator/Login.aspx' },
    { name: 'UKG Appointments', url: 'https://oac.fmsiportal.com/oacweb', linkTypes: ['retail'] },
    { name: 'UKG Lobby Tracking', url: 'https://fmsi-lts.com/AAA', linkTypes: ['retail'] },
    { name: 'Uniform Collateral Data Portal (UCDP)', url: 'https://www.uniformdataportal.com/VAMAuthUtility/login' },
    { name: 'URES', url: 'https://uresinc.com/', linkTypes: ['lending'] },
    { name: 'US Dollars', url: 'https://usdollars.usss.gov/usdollars/login.xhtml?dswid=4700', related: ['USDollars'] },
    { name: 'US Treasury', url: 'https://home.treasury.gov/', linkTypes: ['retail'] },
    { name: 'USPS', url: 'https://www.usps.com/', related: ['United States Postal Service', 'US Postal Service'], linkTypes: ['retail'] },

    // Links from V
    { name: 'Veterans Administration', url: 'https://www.va.gov/', linkTypes: ['retail'] },
    { name: 'Vintek', url: 'https://www.vintektime.com/Login.do', linkTypes: ['lending'] },
    { name: 'VISA Cats', url: 'https://cats.visaonline.com/', linkTypes: ['retail'] },
    { name: 'VISA Prepaid', url: 'https://www.visadpsprepaid.com/Identity', linkTypes: ['retail'], related: ['Gift Cards'], addInfo: 'Must use in Edge' },
    { name: 'Visio', url: 'https://www.microsoft365.com/launch/visio?auth=2' },

    // Links from W
    { name: 'W9 Form', url: 'https://www.irs.gov/pub/irs-pdf/fw9.pdf' },
    { name: 'WC3', url: 'https://cv.wc3.com/cv/Login.aspx?ac=v&isClassic=True', related: ['Fiserv'] },
    { name: 'Williamson County Probate Court', url: 'https://www.wilcotx.gov/447/Probate' },
    { name: 'WF Servicer Connect', url: 'https://www.servicerconnect.com/a/welcome.html', linkTypes: ['lending'] },
    { name: 'Work Number', url: 'https://secure2.verifier.theworknumber.com/verifier4/Account/LogOn?ReturnUrl=%2fverifier4%2f', linkTypes: ['lending'] },

    // Links from X
    // No links yet

    // Links from Y
    // No links yet

    // Links from Z
];

export default allLinks;