import React, { useState, useEffect } from 'react';
import { Volume2, RotateCcw, Brain, CheckCircle, Languages, Headphones } from 'lucide-react';

// 直接將 500 個單字內建在 App.jsx，解決編譯與路徑問題
const initialVocabulary = [
  // --- 1-100 ---
  { word: "Acquisition", phonetic: "/ˌækwɪˈzɪʃn/", pos: "noun", meaning: "收購/獲得", example: "The company's latest acquisition expanded its market share.", exampleCN: "該公司最近的一次收購擴大了其市場份額。" },
  { word: "Amended", phonetic: "/əˈmendɪd/", pos: "adj", meaning: "修正過的", example: "The amended contract was signed by both parties yesterday.", exampleCN: "修正後的合同已於昨天由雙方簽署。" },
  { word: "Appraisal", phonetic: "/əˈpreɪzl/", pos: "noun", meaning: "評價/考核", example: "Employees receive a performance appraisal every six months.", exampleCN: "員工每六個月接受一次績效考核。" },
  { word: "Audit", phonetic: "/ˈɔːdɪt/", pos: "verb/noun", meaning: "稽核/查帳", example: "The tax office decided to audit the firm's financial records.", exampleCN: "稅務局決定對該公司的財務記錄進行稽核。" },
  { word: "Beverage", phonetic: "/ˈbevərɪdʒ/", pos: "noun", meaning: "飲料", example: "Complimentary beverages are served during the flight.", exampleCN: "航行期間提供免費飲料。" },
  { word: "Briefing", phonetic: "/ˈbriːfɪŋ/", pos: "noun", meaning: "辦公簡報", example: "The manager gave a brief briefing on the new safety rules.", exampleCN: "經理針對新的安全規定做了一個簡短的簡報。" },
  { word: "Candidate", phonetic: "/ˈkændɪdeɪt/", pos: "noun", meaning: "候選人", example: "We have narrowed the search down to three qualified candidates.", exampleCN: "我們已將搜尋範圍縮小到三位合格的候選人。" },
  { word: "Circulate", phonetic: "/ˈsɜːrkjəleɪt/", pos: "verb", meaning: "傳閱/流通", example: "Please circulate this memo to all staff members.", exampleCN: "請將這份備忘錄傳閱給所有員工。" },
  { word: "Collateral", phonetic: "/kəˈlætərəl/", pos: "noun", meaning: "抵押品", example: "He used his house as collateral for the bank loan.", exampleCN: "他用自己的房子作為銀行貸款的抵押品。" },
  { word: "Commission", phonetic: "/kəˈmɪʃn/", pos: "noun", meaning: "佣金/委員會", example: "The real estate agent earns a 3 percent commission on sales.", exampleCN: "房地產經紀人從銷售中賺取 3% 的佣金。" },
  { word: "Commodity", phonetic: "/kəˈmɑːdəti/", pos: "noun", meaning: "商品/日用品", example: "Oil is a precious commodity in the global market.", exampleCN: "石油在全球市場上是一種珍貴的商品。" },
  { word: "Consolidated", phonetic: "/kənˈsɑːlɪdeɪtɪd/", pos: "adj", meaning: "合併的/統一的", example: "The consolidated financial statement shows the total profit.", exampleCN: "合併財務報表顯示了總利潤。" },
  { word: "Correspondence", phonetic: "/ˌkɔːrəˈspɑːndəns/", pos: "noun", meaning: "通信/信件", example: "Please keep all business correspondence for at least five years.", exampleCN: "請將所有商業信件保留至少五年。" },
  { word: "Curriculum Vitae", phonetic: "/kəˌrɪkjələm ˈviːtaɪ/", pos: "noun", meaning: "履歷表", example: "Applicants are requested to submit a curriculum vitae.", exampleCN: "申請人須提交一份履歷表。" },
  { word: "Delegation", phonetic: "/ˌdelɪˈɡeɪʃn/", pos: "noun", meaning: "代表團/授權", example: "The delegation from France arrived at the airport this morning.", exampleCN: "來自法國的代表團今天上午抵達機場。" },
  { word: "Default", phonetic: "/dɪˈfɔːlt/", pos: "verb", meaning: "違約/不履行", example: "If you default on your loan, the bank may seize your car.", exampleCN: "如果你不履行貸款協議，銀行可能會沒收你的汽車。" },
  { word: "Dividend", phonetic: "/ˈdɪvɪdend/", pos: "noun", meaning: "紅利/股息", example: "The company announced a higher dividend for shareholders.", exampleCN: "公司宣布向股東派發更高的紅利。" },
  { word: "Expenditure", phonetic: "/ɪkˈspendɪtʃər/", pos: "noun", meaning: "支出/消費", example: "The annual expenditure on research has increased significantly.", exampleCN: "每年的研發支出大幅增加。" },
  { word: "Feasibility", phonetic: "/ˌfiːzəˈbɪləti/", pos: "noun", meaning: "可行性", example: "We are conducting a feasibility study for the new project.", exampleCN: "我們正為這個新計畫進行可行性研究。" },
  { word: "Fluctuation", phonetic: "/ˌflʌktʃuˈeɪʃn/", pos: "noun", meaning: "波動/起伏", example: "Prices are subject to market fluctuations.", exampleCN: "價格受市場波動影響。" },
  { word: "Incentive", phonetic: "/ɪnˈsentɪv/", pos: "noun", meaning: "獎勵/誘因", example: "The company offers a performance-based incentive program.", exampleCN: "公司提供基於績效的獎勵計畫。" },
  { word: "Inventory", phonetic: "/ˈɪnvəntɔːri/", pos: "noun", meaning: "存貨/盤點", example: "We need to conduct a physical inventory of the warehouse.", exampleCN: "我們需要對倉庫進行實物盤點。" },
  { word: "Liability", phonetic: "/ˌlaɪəˈbɪləti/", pos: "noun", meaning: "責任/債務", example: "The company admitted liability for the defective products.", exampleCN: "公司承認對瑕疵產品負有責任。" },
  { word: "Logistics", phonetic: "/ləˈdʒɪstɪks/", pos: "noun", meaning: "物流", example: "She works in the logistics department of a shipping firm.", exampleCN: "她在一家貨運公司的物流部門工作。" },
  { word: "Mandatory", phonetic: "/ˈmændətɔːri/", pos: "adj", meaning: "強制性的", example: "Attendance at the orientation is mandatory for new staff.", exampleCN: "新員工必須參加職前說明會。" },
  { word: "Negotiate", phonetic: "/nɪˈɡoʊʃieɪt/", pos: "verb", meaning: "談判/協商", example: "We managed to negotiate a better price for the materials.", exampleCN: "我們成功協商到了更好的材料價格。" },
  { word: "Outsource", phonetic: "/ˈaʊtsɔːrs/", pos: "verb", meaning: "外包", example: "The firm decided to outsource its IT services to India.", exampleCN: "該公司決定將其 IT 服務外包給印度。" },
  { word: "Patronage", phonetic: "/ˈpætrənɪdʒ/", pos: "noun", meaning: "惠顧/資助", example: "We thank you for your continued patronage over the years.", exampleCN: "感謝您多年來持續的惠顧。" },
  { word: "Prerequisite", phonetic: "/ˌpriːˈrekwəzɪt/", pos: "noun", meaning: "先決條件", example: "A college degree is a prerequisite for this position.", exampleCN: "大學學位是這個職位的先決條件。" },
  { word: "Prominent", phonetic: "/ˈprɑːmɪnənt/", pos: "adj", meaning: "顯著的/著名的", example: "He is a prominent figure in the local business community.", exampleCN: "他是當地商界的知名人士。" },
  { word: "Quorum", phonetic: "/ˈkwɔːrəm/", pos: "noun", meaning: "法定人數", example: "We cannot hold the meeting because we don't have a quorum.", exampleCN: "由於人數不足法定名額，我們無法開會。" },
  { word: "Ratify", phonetic: "/ˈrætɪfaɪ/", pos: "verb", meaning: "批准/認可", example: "The board is expected to ratify the agreement tomorrow.", exampleCN: "董事會預計明天批准該協議。" },
  { word: "Recession", phonetic: "/rɪˈseʃn/", pos: "noun", meaning: "經濟衰退", example: "The retail industry was hit hard during the global recession.", exampleCN: "零售業在全球經濟衰退期間受到重創。" },
  { word: "Remuneration", phonetic: "/rɪˌmjuːnəˈreɪʃn/", pos: "noun", meaning: "酬勞/薪資", example: "High level of skill usually commands higher remuneration.", exampleCN: "高技能水平通常意味著更高的酬勞。" },
  { word: "Stagnant", phonetic: "/ˈstæɡnənt/", pos: "adj", meaning: "停滯的/不景氣的", example: "The economy has remained stagnant for the past year.", exampleCN: "過去一年經濟一直停滯不前。" },
  { word: "Subsidize", phonetic: "/ˈsʌbsɪdaɪz/", pos: "verb", meaning: "補貼/資助", example: "The government will subsidize the installation of solar panels.", exampleCN: "政府將補貼太陽能板的安裝。" },
  { word: "Tariff", phonetic: "/ˈtærɪf/", pos: "noun", meaning: "關稅", example: "The government imposed a new tariff on imported electronics.", exampleCN: "政府對進口電子產品徵收新關稅。" },
  { word: "Unanimous", phonetic: "/juˈnænɪməs/", pos: "adj", meaning: "一致同意的", example: "The board reached a unanimous decision to hire him.", exampleCN: "董事會一致決定聘請他。" },
  { word: "Versatile", phonetic: "/ˈvɜːrsətl/", pos: "adj", meaning: "多才多藝的/多功能的", example: "This software is a versatile tool for graphic designers.", exampleCN: "這款軟體是給平面設計師使用的多功能工具。" },
  { word: "Warranty", phonetic: "/ˈwɔːrənti/", pos: "noun", meaning: "保固/保證書", example: "The vacuum cleaner comes with a two-year warranty.", exampleCN: "這台吸塵器附有兩年保固。" },
  { word: "Yield", phonetic: "/jiːld/", pos: "noun", meaning: "收益/產量", example: "The investment provided a high annual yield.", exampleCN: "這項投資提供了很高的年收益。" },
  { word: "Acknowledge", phonetic: "/əkˈnɑːlɪdʒ/", pos: "verb", meaning: "承認/告知收到", example: "Please acknowledge receipt of this email.", exampleCN: "請告知已收到此電子郵件。" },
  { word: "Affiliate", phonetic: "/əˈfɪlieɪt/", pos: "noun", meaning: "分支機構/聯營公司", example: "Our company has affiliates in several European countries.", exampleCN: "我們公司在幾個歐洲國家設有分支機構。" },
  { word: "Allocate", phonetic: "/ˈæləkeɪt/", pos: "verb", meaning: "分配/撥款", example: "The council will allocate funds for the new park.", exampleCN: "議會將為新公園撥款。" },
  { word: "Benchmark", phonetic: "/ˈbentʃmɑːrk/", pos: "noun", meaning: "基準/標竿", example: "This product is the benchmark for quality in the industry.", exampleCN: "該產品是該行業質量的基準。" },
  { word: "Collaboration", phonetic: "/kəˌlæbəˈreɪʃn/", pos: "noun", meaning: "合作/協作", example: "The project was a collaboration between two departments.", exampleCN: "該項目是兩個部門之間的合作。" },
  { word: "Compliance", phonetic: "/kəmˈplaɪəns/", pos: "noun", meaning: "遵守/服從", example: "The factory is in full compliance with safety regulations.", exampleCN: "工廠完全符合安全規定。" },
  { word: "Confidential", phonetic: "/ˌkɑːnfɪˈdenʃl/", pos: "adj", meaning: "機密的", example: "The information in this report is strictly confidential.", exampleCN: "本報告中的信息是嚴格保密的。" },
  { word: "Deficit", phonetic: "/ˈdefɪsɪt/", pos: "noun", meaning: "赤字/虧損", example: "The government is trying to reduce the budget deficit.", exampleCN: "政府正試圖減少預算赤字。" },
  { word: "Endorsement", phonetic: "/ɪnˈdɔːrsmənt/", pos: "noun", meaning: "背書/贊同", example: "The celebrity's endorsement boosted sales significantly.", exampleCN: "名人的代言顯著提升了銷售額。" },

  // --- 101-200 ---
  { word: "Abundant", phonetic: "/əˈbʌndənt/", pos: "adj", meaning: "豐富的/充足的", example: "The area has an abundant supply of natural gas.", exampleCN: "該地區有豐富的天然氣供應。" },
  { word: "Accommodate", phonetic: "/əˈkɑːmədeɪt/", pos: "verb", meaning: "容納/提供住宿", example: "The hotel can accommodate up to 500 guests.", exampleCN: "這家酒店最多可容納 500 名客人。" },
  { word: "Accumulate", phonetic: "/əˈkjuːmjəleɪt/", pos: "verb", meaning: "累積/堆積", example: "We've accumulated so much trash over the years.", exampleCN: "這些年來我們累積了這麼多垃圾。" },
  { word: "Adhere", phonetic: "/ədˈhɪr/", pos: "verb", meaning: "堅持/遵守", example: "Staff must adhere to the company's dress code.", exampleCN: "員工必須遵守公司的服裝規定。" },
  { word: "Adjacent", phonetic: "/əˈdʒeɪsnt/", pos: "adj", meaning: "鄰近的", example: "The hotel is adjacent to the airport.", exampleCN: "該酒店鄰近機場。" },
  { word: "Adjourn", phonetic: "/əˈdʒɜːrn/", pos: "verb", meaning: "休會/延期", example: "The chairperson adjourned the meeting until tomorrow.", exampleCN: "主席宣布休會至明天。" },
  { word: "Advocate", phonetic: "/ˈædvəkeɪt/", pos: "verb/noun", meaning: "主張/提倡者", example: "He advocates for environmental protection.", exampleCN: "他提倡環境保護。" },
  { word: "Aggregate", phonetic: "/ˈæɡrɪɡət/", pos: "noun/adj", meaning: "總計/合計的", example: "The aggregate sales for the quarter were impressive.", exampleCN: "本季度的總銷售額令人印象深刻。" },
  { word: "Alleviate", phonetic: "/əˈliːvieɪt/", pos: "verb", meaning: "減輕/緩和", example: "The new medicine will help alleviate the pain.", exampleCN: "新藥將有助於減輕疼痛。" },
  { word: "Ambiguous", phonetic: "/æmˈbɪɡjuəs/", pos: "adj", meaning: "含糊不清的", example: "Her instructions were somewhat ambiguous.", exampleCN: "她的指令有些含糊不清。" },
  { word: "Ample", phonetic: "/ˈæmpl/", pos: "adj", meaning: "充足的/寬敞的", example: "There is ample parking space behind the building.", exampleCN: "大樓後面有充足的停車位。" },
  { word: "Analogy", phonetic: "/əˈnælədʒi/", pos: "noun", meaning: "類比/類推", example: "He used an analogy to explain the complex concept.", exampleCN: "他用類比來解釋這個複雜的概念。" },
  { word: "Appendix", phonetic: "/əˈpendɪks/", pos: "noun", meaning: "附錄", example: "Full details are given in the appendix.", exampleCN: "詳細資料見附錄。" },
  { word: "Appraise", phonetic: "/əˈpreɪz/", pos: "verb", meaning: "估價/評價", example: "An expert was called in to appraise the jewelry.", exampleCN: "請來了一位專家為珠寶估價。" },
  { word: "Arbitrary", phonetic: "/ˈɑːrbətreri/", pos: "adj", meaning: "隨意的/武斷的", example: "The decision was based on arbitrary criteria.", exampleCN: "該決定是基於隨意的標準。" },
  { word: "Archive", phonetic: "/ˈɑːrkaɪv/", pos: "noun/verb", meaning: "檔案室/存檔", example: "The old documents are stored in the national archives.", exampleCN: "舊文件儲存在國家檔案館中。" },
  { word: "Arduous", phonetic: "/ˈɑːrdʒuəs/", pos: "adj", meaning: "艱鉅的/費力的", example: "It was an arduous task that took several months.", exampleCN: "這是一項耗時數月的艱鉅任務。" },
  { word: "Assert", phonetic: "/əˈsɜːrt/", pos: "verb", meaning: "斷言/維護", example: "She continued to assert her innocence.", exampleCN: "她繼續堅稱自己是清白的。" },
  { word: "Asset", phonetic: "/ˈæset/", pos: "noun", meaning: "資產/優點", example: "Knowledge of English is a great asset in business.", exampleCN: "英語知識在商業中是一大優勢。" },
  { word: "Assimilate", phonetic: "/əˈsɪməleɪt/", pos: "verb", meaning: "同化/吸收", example: "New staff need time to assimilate the company culture.", exampleCN: "新員工需要時間來吸收公司文化。" },
  { word: "Assurance", phonetic: "/əˈʃʊrəns/", pos: "noun", meaning: "保證/自信", example: "He gave me his assurance that the work would be done.", exampleCN: "他向我保證工作會完成。" },
  { word: "Attain", phonetic: "/əˈteɪn/", pos: "verb", meaning: "達到/獲得", example: "She has attained a high level of proficiency.", exampleCN: "她已達到了很高的熟練程度。" },
  { word: "Attest", phonetic: "/əˈtest/", pos: "verb", meaning: "證明/證實", example: "The witnesses can attest to the truth of his statement.", exampleCN: "證人可以證實他陳述的真實性。" },
  { word: "Attribute", phonetic: "/əˈtrɪbjuːt/", pos: "verb/noun", meaning: "歸因於/特質", example: "He attributes his success to hard work.", exampleCN: "他將成功歸因於努力工作。" },
  { word: "Auction", phonetic: "/ˈɔːkʃn/", pos: "noun/verb", meaning: "拍賣", example: "The rare painting will be sold at auction next week.", exampleCN: "這幅稀有畫作將於下週拍賣。" },
  { word: "Authentic", phonetic: "/ɔːˈθentɪk/", pos: "adj", meaning: "真實的/道地的", example: "The restaurant serves authentic Italian cuisine.", exampleCN: "這家餐廳供應道地的義大利菜。" },
  { word: "Authorize", phonetic: "/ˈɔːθəraɪz/", pos: "verb", meaning: "授權/批准", example: "Only the manager can authorize this payment.", exampleCN: "只有經理才能授權這筆付款。" },
  { word: "Autonomous", phonetic: "/ɔːˈtɑːnəməs/", pos: "adj", meaning: "自治的/自主的", example: "The branch office operates as an autonomous unit.", exampleCN: "分公司作為一個自主單位運作。" },
  { word: "Axiom", phonetic: "/ˈæksiəm/", pos: "noun", meaning: "公理/格言", example: "It is an axiom in business that the customer is always right.", exampleCN: "在商業中，顧客永遠是對的是一條公理。" },
  { word: "Backup", phonetic: "/ˈbækʌp/", pos: "noun", meaning: "備份/支援", example: "Always make a backup of your important files.", exampleCN: "務必為您的重要文件製作備份。" },
  { word: "Barrier", phonetic: "/ˈbæriər/", pos: "noun", meaning: "障礙/隔閡", example: "Language barriers can sometimes cause misunderstandings.", exampleCN: "語言障礙有時會導致誤解。" },
  { word: "Beneficiary", phonetic: "/ˌbenɪˈfɪʃieri/", pos: "noun", meaning: "受益人", example: "He is the sole beneficiary of his father's will.", exampleCN: "他是他父親遺囑的唯一受益人。" },
  { word: "Bias", phonetic: "/ˈbaɪəs/", pos: "noun", meaning: "偏見", example: "The reporter was accused of political bias.", exampleCN: "該記者被指責有政治偏見。" },
  { word: "Bid", phonetic: "/bɪd/", pos: "verb/noun", meaning: "出價/投標", example: "Our company submitted a bid for the government contract.", exampleCN: "我們公司為政府合同提交了投標。" },
  { word: "Binding", phonetic: "/ˈbaɪndɪŋ/", pos: "adj", meaning: "有約束力的", example: "The contract is legally binding on both parties.", exampleCN: "該合同對雙方都具有法律約束力。" },
  { word: "Blueprint", phonetic: "/ˈbluːprɪnt/", pos: "noun", meaning: "藍圖/計畫", example: "The architect showed us the blueprints for the new library.", exampleCN: "建築師向我們展示了新圖書館的藍圖。" },
  { word: "Bonus", phonetic: "/ˈboʊnəs/", pos: "noun", meaning: "獎金/額外好處", example: "All employees will receive a year-end bonus.", exampleCN: "所有員工都將獲得年終獎金。" },
  { word: "Boom", phonetic: "/buːm/", pos: "noun/verb", meaning: "激增/繁榮", example: "There has been a boom in the housing market lately.", exampleCN: "最近住房市場出現了繁榮。" },
  { word: "Boost", phonetic: "/buːst/", pos: "verb/noun", meaning: "提升/促進", example: "The tax cuts are intended to boost the economy.", exampleCN: "減稅旨在促進經濟。" },
  { word: "Breach", phonetic: "/briːtʃ/", pos: "noun/verb", meaning: "違約/違反", example: "This is a clear breach of the safety regulations.", exampleCN: "這明顯違反了安全規定。" },
  { word: "Breakdown", phonetic: "/ˈbreɪkdaʊn/", pos: "noun", meaning: "故障/明細", example: "Can you give us a breakdown of the costs?", exampleCN: "你能給我們一份費用明細嗎？" },
  { word: "Breakthrough", phonetic: "/ˈbreɪkθruː/", pos: "noun", meaning: "突破", example: "Scientists have made a major breakthrough in cancer research.", exampleCN: "科學家在癌症研究方面取得了重大突破。" },
  { word: "Broker", phonetic: "/ˈbroʊkər/", pos: "noun", meaning: "經紀人", example: "He works as a stockbroker on Wall Street.", exampleCN: "他在華爾街擔任股票經紀人。" },
  { word: "Browse", phonetic: "/braʊz/", pos: "verb", meaning: "瀏覽", example: "Customers are welcome to browse the bookstore.", exampleCN: "歡迎顧客瀏覽書店。" },
  { word: "Budget", phonetic: "/ˈbʌdʒɪt/", pos: "noun/verb", meaning: "預算", example: "We need to stay within our budget for this project.", exampleCN: "我們在這個項目中需要保持在預算範圍內。" },
  { word: "Bulk", phonetic: "/bʌlk/", pos: "noun/adj", meaning: "大量/大宗的", example: "The office buys paper in bulk to save money.", exampleCN: "辦公室大批購買紙張以節省開支。" },
  { word: "Bureaucracy", phonetic: "/bjʊˈrɑːkrəsi/", pos: "noun", meaning: "官僚主義/官僚機構", example: "The new laws aim to reduce government bureaucracy.", exampleCN: "新法律旨在減少政府的官僚作風。" },
  { word: "Calculate", phonetic: "/ˈkælkjuleɪt/", pos: "verb", meaning: "計算", example: "We need to calculate the total cost of the trip.", exampleCN: "我們需要計算旅行的總費用。" },
  { word: "Calendar", phonetic: "/ˈkælɪndər/", pos: "noun", meaning: "日曆/日程表", example: "Please check your calendar for a suitable meeting time.", exampleCN: "請檢查您的日程表，找一個合適的開會時間。" },
  { word: "Campaign", phonetic: "/kæmˈpeɪn/", pos: "noun/verb", meaning: "活動/競選", example: "The marketing campaign was extremely successful.", exampleCN: "這次營銷活動非常成功。" },
  { word: "Cancel", phonetic: "/ˈkænsl/", pos: "verb", meaning: "取消", example: "I need to cancel my hotel reservation.", exampleCN: "我需要取消我的酒店預訂。" },
  { word: "Capacity", phonetic: "/kəˈpæsəti/", pos: "noun", meaning: "容量/能力", example: "The stadium has a seating capacity of 50,000.", exampleCN: "體育場可容納 50,000 人。" },
  { word: "Capital", phonetic: "/ˈkæpɪtl/", pos: "noun", meaning: "資本/資金/首都", example: "The company needs more capital to expand.", exampleCN: "公司需要更多資金來擴張。" },
  { word: "Cargo", phonetic: "/ˈkɑːrɡoʊ/", pos: "noun", meaning: "貨物", example: "The ship was carrying a cargo of electronics.", exampleCN: "這艘船載著一批電子產品。" },
  { word: "Cashier", phonetic: "/kæˈʃɪr/", pos: "noun", meaning: "收銀員", example: "The cashier gave me the wrong change.", exampleCN: "收銀員找錯了錢。" },
  { word: "Casual", phonetic: "/ˈkæʒuəl/", pos: "adj", meaning: "便裝的/非正式的", example: "The office has a casual dress code on Fridays.", exampleCN: "週五辦公室可以穿便裝。" },
  { word: "Catalog", phonetic: "/ˈkætəlɔːɡ/", pos: "noun/verb", meaning: "目錄", example: "You can find all our products in this catalog.", exampleCN: "您可以在這本目錄中找到我們所有的產品。" },
  { word: "Category", phonetic: "/ˈkætəɡɔːri/", pos: "noun", meaning: "類別/範疇", example: "Participants were divided into three categories.", exampleCN: "參與者被分為三類。" },
  { word: "Cater", phonetic: "/ˈkeɪtər/", pos: "verb", meaning: "提供飲食/迎合", example: "We use a local firm to cater for our staff parties.", exampleCN: "我們聘請當地公司為員工聚會提供飲食。" },
  { word: "Caution", phonetic: "/ˈkɔːʃn/", pos: "noun/verb", meaning: "謹慎/警告", example: "You should exercise caution when driving in the rain.", exampleCN: "雨中開車時應格外小心。" },
  { word: "Cease", phonetic: "/siːs/", pos: "verb", meaning: "停止", example: "The company has ceased all operations in that country.", exampleCN: "該公司已停止在該國的所有業務。" },
  { word: "Certificate", phonetic: "/sərˈtɪfɪkət/", pos: "noun", meaning: "證書", example: "She received a certificate of completion after the course.", exampleCN: "課後她收到了結業證書。" },
  { word: "Chain", phonetic: "/tʃeɪn/", pos: "noun", meaning: "連鎖店/鏈條", example: "He owns a chain of restaurants across the country.", exampleCN: "他在全國擁有一家連鎖餐廳。" },
  { word: "Chairman", phonetic: "/ˈtʃermən/", pos: "noun", meaning: "主席/董事長", example: "The chairman will lead the discussion at the board meeting.", exampleCN: "董事長將主持董事會的討論。" },
  { word: "Chamber", phonetic: "/ˈtʃeɪmbər/", pos: "noun", meaning: "議院/辦公室/商會", example: "She is a member of the local Chamber of Commerce.", exampleCN: "她是當地商會的成員。" },
  { word: "Chapter", phonetic: "/ˈtʃæptər/", pos: "noun", meaning: "章節", example: "Please read the first three chapters for tomorrow's class.", exampleCN: "請讀完前三章以備明天的課。" },
  { word: "Characteristic", phonetic: "/ˌkærəktəˈrɪstɪk/", pos: "adj/noun", meaning: "特有的/特徵", example: "Patience is a key characteristic of a good teacher.", exampleCN: "耐心是好老師的一個關鍵特徵。" },
  { word: "Charity", phonetic: "/ˈtʃærəti/", pos: "noun", meaning: "慈善機構", example: "The company donated a large sum of money to charity.", exampleCN: "公司向慈善機構捐贈了一大筆錢。" },
  { word: "Chart", phonetic: "/tʃɑːrt/", pos: "noun/verb", meaning: "圖表", example: "The chart shows the sales growth over the last year.", exampleCN: "圖表顯示了過去一年的銷售增長。" },
  { word: "Charter", phonetic: "/ˈtʃːrtər/", pos: "noun/verb", meaning: "包租/憲章", example: "We decided to charter a private plane for the trip.", exampleCN: "我們決定包一架私人飛機旅行。" },
  { word: "Chief", phonetic: "/tʃiːf/", pos: "adj/noun", meaning: "主要的/首領", example: "He is the chief executive officer of the corporation.", exampleCN: "他是該公司的首席執行官。" },
  { word: "Chronic", phonetic: "/ˈkrɑːnɪk/", pos: "adj", meaning: "長期的/慢性的", example: "The city suffers from chronic traffic congestion.", exampleCN: "該市飽受長期交通擁堵之苦。" },
  { word: "Circuit", phonetic: "/ˈsɜːrkɪt/", pos: "noun", meaning: "電路/巡迴", example: "There is a fault in the electrical circuit.", exampleCN: "電路中有故障。" },
  { word: "Circumstance", phonetic: "/ˈsɜːrkəmstæns/", pos: "noun", meaning: "情況/環境", example: "Under no circumstances should you leave the building.", exampleCN: "在任何情況下都不應離開大樓。" },
  { word: "Citation", phonetic: "/saɪˈteɪʃn/", pos: "noun", meaning: "引文/傳票", example: "He received a citation for his brave actions.", exampleCN: "他因勇敢的行為而受到表彰。" },
  { word: "Citizen", phonetic: "/ˈsɪtɪzn/", pos: "noun", meaning: "公民/市民", example: "Every citizen has the right to vote.", exampleCN: "每個公民都有投票權。" },
  { word: "Civil", phonetic: "/ˈsɪvl/", pos: "adj", meaning: "公民的/民事的", example: "The dispute was settled in a civil court.", exampleCN: "糾紛在民事法庭結案。" },
  { word: "Claim", phonetic: "/kleɪm/", pos: "verb/noun", meaning: "索賠/聲稱", example: "He made a claim for damages after the accident.", exampleCN: "事故發生後，他提出了損害賠償要求。" },
  { word: "Clarify", phonetic: "/ˈklærəfaɪ/", pos: "verb", meaning: "澄清/闡明", example: "I need to clarify some points in the contract.", exampleCN: "我需要澄清合同中的一些要點。" },
  { word: "Classic", phonetic: "/ˈklæsɪk/", pos: "adj/noun", meaning: "經典的", example: "This is a classic example of poor management.", exampleCN: "這是管理不善的一個典型例子。" },
  { word: "Clause", phonetic: "/klɔːz/", pos: "noun", meaning: "條款", example: "There is a cancellation clause in the agreement.", exampleCN: "協議中有取消條款。" },
  { word: "Client", phonetic: "/ˈklaɪənt/", pos: "noun", meaning: "客戶", example: "We have built a strong relationship with our clients.", exampleCN: "我們與客戶建立了牢固的關係。" },
  { word: "Climate", phonetic: "/ˈklaɪmət/", pos: "noun", meaning: "氣候", example: "The current economic climate is very uncertain.", exampleCN: "當前的經濟氣候非常不確定。" },
  { word: "Clinic", phonetic: "/ˈklɪnɪk/", pos: "noun", meaning: "診所", example: "The local health clinic is open from 9 AM to 5 PM.", exampleCN: "當地保健診所的營業時間為上午 9 點至下午 5 點。" },
  { word: "Clue", phonetic: "/kluː/", pos: "noun", meaning: "線索", example: "The police are looking for clues at the scene of the crime.", exampleCN: "警察正在犯罪現場尋找線索。" },
  { word: "Coach", phonetic: "/koʊtʃ/", pos: "noun/verb", meaning: "教練/指導", example: "He was hired to coach the national football team.", exampleCN: "他受聘擔任國家足球隊的教練。" },
  { word: "Coal", phonetic: "/koʊl/", pos: "noun", meaning: "煤", example: "Coal was once the main source of energy for industry.", exampleCN: "煤曾是工業的主要能源來源。" },
  { word: "Code", phonetic: "/koʊd/", pos: "noun/verb", meaning: "代碼/法規", example: "Please enter your security code to access the system.", exampleCN: "請輸入您的安全代碼以進入系統。" },
  { word: "Cognitive", phonetic: "/ˈkɑːɡnətɪv/", pos: "adj", meaning: "認知的", example: "The research focuses on the cognitive development of children.", exampleCN: "研究重點是兒童的認知發展。" },
  { word: "Coin", phonetic: "/kɔɪn/", pos: "noun/verb", meaning: "硬幣/創造(新詞)", example: "He has a large collection of rare coins.", exampleCN: "他收藏了大量稀有硬幣。" },
  { word: "Coincide", phonetic: "/ˌkoʊɪnˈsaɪd/", pos: "verb", meaning: "同時發生", example: "My vacation coincides with the national holidays.", exampleCN: "我的假期正好趕上國定假日。" },
  { word: "Collaborate", phonetic: "/kəˈlæbəreɪt/", pos: "verb", meaning: "合作", example: "Researchers from different universities collaborated on the study.", exampleCN: "來自不同大學的研究人員合作進行了這項研究。" },
  { word: "Collapse", phonetic: "/kəˈlæps/", pos: "verb/noun", meaning: "崩潰/倒塌", example: "The bridge collapsed during the heavy earthquake.", exampleCN: "橋樑在大地震中倒塌了。" },
  { word: "Colleague", phonetic: "/ˈkɑːliːɡ/", pos: "noun", meaning: "同事", example: "I discussed the proposal with my colleagues.", exampleCN: "我和同事們討論了這個提案。" },
  { word: "Collect", phonetic: "/kəˈlekt/", pos: "verb", meaning: "收集", example: "The agency will collect data on consumer behavior.", exampleCN: "該機構將收集有關消費者行為的數據。" },
  { word: "College", phonetic: "/ˈkɑːlɪdʒ/", pos: "noun", meaning: "學院/大學", example: "He is planning to go to college after high school.", exampleCN: "他計劃高中畢業後上大學。" },
  { word: "Collision", phonetic: "/kəˈlɪʒn/", pos: "noun", meaning: "碰撞", example: "The accident was caused by a head-on collision.", exampleCN: "事故是由迎面碰撞引起的。" },
  { word: "Colony", phonetic: "/ˈkɑːləni/", pos: "noun", meaning: "殖民地/群體", example: "India was once a British colony.", exampleCN: "印度曾是英國殖民地。" },
  { word: "Column", phonetic: "/ˈkɑːləm/", pos: "noun", meaning: "專欄/柱子/列", example: "He writes a weekly column for the local newspaper.", exampleCN: "他為當地報紙寫每週專欄。" },

  // --- 201-300 ---
  { word: "Combine", phonetic: "/kəmˈbaɪn/", pos: "verb", meaning: "結合/合併", example: "We can combine these two departments to save costs.", exampleCN: "我們可以合併這兩個部門以節省成本。" },
  { word: "Comfort", phonetic: "/ˈkʌmfərt/", pos: "noun/verb", meaning: "舒適/安慰", example: "The new office chairs are designed for maximum comfort.", exampleCN: "新的辦公椅旨在提供最大的舒適感。" },
  { word: "Command", phonetic: "/kəˈmænd/", pos: "noun/verb", meaning: "命令/掌握", example: "She has an excellent command of the English language.", exampleCN: "她精通英語。" },
  { word: "Commemorate", phonetic: "/kəˈmeməreɪt/", pos: "verb", meaning: "紀念/慶祝", example: "The statue was built to commemorate the victory.", exampleCN: "建造這座雕像是為了紀念勝利。" },
  { word: "Commence", phonetic: "/kəˈmens/", pos: "verb", meaning: "開始", example: "The construction work is scheduled to commence next week.", exampleCN: "建築工程定於下週開始。" },
  { word: "Commend", phonetic: "/kəˈmend/", pos: "verb", meaning: "稱讚/推薦", example: "The manager commended the team for their hard work.", exampleCN: "經理稱讚團隊的努力工作。" },
  { word: "Comment", phonetic: "/ˈkɑːment/", pos: "noun/verb", meaning: "評論/註釋", example: "Please feel free to leave a comment on our website.", exampleCN: "請隨時在我們的網站上留言。" },
  { word: "Commerce", phonetic: "/ˈkɑːmɜːrs/", pos: "noun", meaning: "商業/貿易", example: "E-commerce has transformed the way people shop.", exampleCN: "電子商務改變了人們的購物方式。" },
  { word: "Commercial", phonetic: "/kəˈmɜːrʃl/", pos: "adj/noun", meaning: "商業的/廣告", example: "The new product was a huge commercial success.", exampleCN: "新產品在商業上取得了巨大的成功。" },
  { word: "Commit", phonetic: "/kəˈmɪt/", pos: "verb", meaning: "致力於/承諾/犯錯", example: "The company is committed to improving customer service.", exampleCN: "公司致力於改善客戶服務。" },
  { word: "Committee", phonetic: "/kəˈmɪti/", pos: "noun", meaning: "委員會", example: "The steering committee will meet once a month.", exampleCN: "指導委員會將每月開一次會。" },
  { word: "Commodity", phonetic: "/kəˈmɑːdəti/", pos: "noun", meaning: "商品/日用品", example: "Oil is a precious commodity in the global market.", exampleCN: "石油在全球市場上是一種珍貴的商品。" },
  { word: "Common", phonetic: "/ˈkɑːmən/", pos: "adj", meaning: "共同的/普遍的", example: "It is common practice to offer a discount for bulk orders.", exampleCN: "大宗訂單提供折扣是普遍的做法。" },
  { word: "Commotion", phonetic: "/kəˈmoʊʃn/", pos: "noun", meaning: "騷動/混亂", example: "The announcement caused quite a commotion in the crowd.", exampleCN: "該公告在人群中引起了不小的騷動。" },
  { word: "Communicate", phonetic: "/kəˈmjuːnɪkeɪt/", pos: "verb", meaning: "溝通/交流", example: "Effective leaders need to communicate clearly with their teams.", exampleCN: "有效的領導者需要與團隊進行清晰的溝通。" },
  { word: "Community", phonetic: "/kəˈmjuːnəti/", pos: "noun", meaning: "社區/群體", example: "The business aims to give back to the local community.", exampleCN: "該企業旨在回饋當地社區。" },
  { word: "Commute", phonetic: "/kəˈmjuːt/", pos: "verb/noun", meaning: "通勤", example: "He has a long commute to work every morning.", exampleCN: "他每天早上上班的路程都很長。" },
  { word: "Compact", phonetic: "/kəmˈpækt/", pos: "adj/noun", meaning: "緊湊的/契約", example: "The device is small and compact, making it easy to carry.", exampleCN: "該設備小巧緊湊，易於攜帶。" },
  { word: "Companion", phonetic: "/kəmˈpæniən/", pos: "noun", meaning: "夥伴/同伴", example: "He was my constant companion during the long trip.", exampleCN: "在漫長的旅行中，他是我恆久的夥伴。" },
  { word: "Company", phonetic: "/ˈkʌmpəni/", pos: "noun", meaning: "公司/陪伴", example: "She works for a multinational pharmaceutical company.", exampleCN: "她在一家跨國製藥公司工作。" },
  { word: "Comparable", phonetic: "/ˈkɑːmpərəbl/", pos: "adj", meaning: "可比較的/相當的", example: "Our prices are comparable to those of our competitors.", exampleCN: "我們的價格與競爭對手的價格相當。" },
  { word: "Comparative", phonetic: "/kəmˈpærətɪv/", pos: "adj", meaning: "比較的/相對的", example: "We are conducting a comparative study of the two markets.", exampleCN: "我們正在對這兩個市場進行比較研究。" },
  { word: "Compare", phonetic: "/kəmˈper/", pos: "verb", meaning: "比較", example: "You should compare the features before buying a phone.", exampleCN: "買手機前你應該比較一下功能。" },
  { word: "Comparison", phonetic: "/kəmˈpærɪsn/", pos: "noun", meaning: "比較/對照", example: "There is no comparison between the two models.", exampleCN: "這兩個型號之間沒有可比性。" },
  { word: "Compassion", phonetic: "/kəmˈpæʃn/", pos: "noun", meaning: "同情/憐憫", example: "The nurses showed great compassion for the patients.", exampleCN: "護士們對病人展現了極大的同情心。" },
  { word: "Compatible", phonetic: "/kəmˈpætəbl/", pos: "adj", meaning: "相容的/一致的", example: "This software is compatible with most operating systems.", exampleCN: "該軟體與大多數作業系統相容。" },
  { word: "Compel", phonetic: "/kəmˈpel/", pos: "verb", meaning: "強迫/迫使", example: "He felt compelled to resign after the scandal.", exampleCN: "醜聞發生後，他感到被迫辭職。" },
  { word: "Compensate", phonetic: "/ˈkɑːmpenseɪt/", pos: "verb", meaning: "補償/賠償", example: "The company will compensate victims of the accident.", exampleCN: "公司將賠償事故受害者。" },
  { word: "Compensation", phonetic: "/ˌkɑːmpenˈseɪʃn/", pos: "noun", meaning: "補償/報酬", example: "The workers are seeking compensation for unpaid wages.", exampleCN: "工人正在尋求未付工資的賠償。" },
  { word: "Competence", phonetic: "/ˈkɑːmpɪtəns/", pos: "noun", meaning: "能力/勝任", example: "We are impressed by her professional competence.", exampleCN: "她的專業能力給我們留下了深刻印象。" },
  { word: "Competent", phonetic: "/ˈkɑːmpɪtənt/", pos: "adj", meaning: "勝任的/有能力的", example: "He is a competent lawyer with years of experience.", exampleCN: "他是一位經驗豐富且能勝任的律師。" },
  { word: "Competition", phonetic: "/ˌkɑːmpəˈtɪʃn/", pos: "noun", meaning: "競爭/比賽", example: "There is fierce competition in the smartphone market.", exampleCN: "智慧型手機市場競爭激烈。" },
  { word: "Competitive", phonetic: "/kəmˈpetətɪv/", pos: "adj", meaning: "有競爭力的", example: "We offer high-quality products at competitive prices.", exampleCN: "我們以有競爭力的價格提供高品質的產品。" },
  { word: "Competitor", phonetic: "/kəmˈpetɪtər/", pos: "noun", meaning: "競爭對手", example: "We need to stay ahead of our major competitors.", exampleCN: "我們需要領先於我們的主要競爭對手。" },
  { word: "Compile", phonetic: "/kəmˈpaɪl/", pos: "verb", meaning: "彙編/編輯", example: "We are compiling a database of customer feedback.", exampleCN: "我們正在彙編客戶反饋數據庫。" },
  { word: "Complain", phonetic: "/kəmˈpleɪn/", pos: "verb", meaning: "抱怨/投訴", example: "Customers have complained about the poor service.", exampleCN: "客戶投訴服務品質差。" },
  { word: "Complaint", phonetic: "/kəmˈpleɪnt/", pos: "noun", meaning: "抱怨/控告", example: "The manager handled the customer's complaint personally.", exampleCN: "經理親自處理了客戶的投訴。" },
  { word: "Complement", phonetic: "/ˈkɑːmplɪment/", pos: "verb/noun", meaning: "補充/補足物", example: "The red wine complements the steak perfectly.", exampleCN: "紅酒完美地襯托了牛排。" },
  { word: "Complementary", phonetic: "/ˌkɑːmplɪˈmentri/", pos: "adj", meaning: "補充的/互補的", example: "The two styles are different but complementary.", exampleCN: "這兩種風格不同但互補。" },
  { word: "Complete", phonetic: "/kəmˈpliːt/", pos: "adj/verb", meaning: "完整的/完成", example: "Please complete the registration form online.", exampleCN: "請在線完成註冊表。" },
  { word: "Complex", phonetic: "/kəmˈpleks/", pos: "adj/noun", meaning: "複雜的/綜合大樓", example: "The situation is far more complex than we expected.", exampleCN: "情況比我們預想的要複雜得多。" },
  { word: "Complexity", phonetic: "/kəmˈpleksəti/", pos: "noun", meaning: "複雜性", example: "The complexity of the task requires expert knowledge.", exampleCN: "這項任務的複雜性需要專業知識。" },
  { word: "Compliance", phonetic: "/kəmˈplaɪəns/", pos: "noun", meaning: "遵守/服從", example: "The factory is in compliance with safety standards.", exampleCN: "工廠符合安全標準。" },
  { word: "Complicate", phonetic: "/ˈkɑːmplɪkeɪt/", pos: "verb", meaning: "使複雜化", example: "The sudden storm complicated the rescue efforts.", exampleCN: "突如其來的風暴使營救工作變得複雜。" },
  { word: "Compliment", phonetic: "/ˈkɑːmplɪmənt/", pos: "noun/verb", meaning: "稱讚/恭維", example: "She received many compliments on her presentation.", exampleCN: "她的演示贏得了許多讚揚。" },
  { word: "Component", phonetic: "/kəmˈpoʊnənt/", pos: "noun", meaning: "組件/成分", example: "The engine is made of many small components.", exampleCN: "引擎是由許多小組件組成的。" },
  { word: "Compose", phonetic: "/kəmˈpoʊz/", pos: "verb", meaning: "組成/作曲/寫作", example: "Water is composed of hydrogen and oxygen.", exampleCN: "水是由氫和氧組成的。" },
  { word: "Composite", phonetic: "/kəmˈpɑːzət/", pos: "adj/noun", meaning: "複合的/合成物", example: "The material is a composite of plastic and metal.", exampleCN: "該材料是塑料和金屬的複合物。" },
  { word: "Composition", phonetic: "/ˌkɑːmpəˈzɪʃn/", pos: "noun", meaning: "成分/作品/作文", example: "The composition of the soil varies across the region.", exampleCN: "該地區的土壤成分各不相同。" },
  { word: "Compound", phonetic: "/ˈkɑːmpaʊnd/", pos: "noun/adj/verb", meaning: "複合物/複合的/加重", example: "The problem was compounded by a lack of communication.", exampleCN: "溝通不足加重了這個問題。" },
  { word: "Comprehend", phonetic: "/ˌkɑːmpriˈhend/", pos: "verb", meaning: "理解/領會", example: "I cannot comprehend why they made such a decision.", exampleCN: "我無法理解他們為什麼做出這樣的決定。" },
  { word: "Comprehensive", phonetic: "/ˌkɑːmpriˈhensɪv/", pos: "adj", meaning: "全面的/廣泛的", example: "The study provides a comprehensive review of the topic.", exampleCN: "該研究對這一主題進行了全面回顧。" },
  { word: "Comprise", phonetic: "/kəmˈpraɪz/", pos: "verb", meaning: "包含/構成", example: "The group comprises 10 members from different countries.", exampleCN: "該小組由來自不同國家的 10 名成員組成。" },
  { word: "Compromise", phonetic: "/ˈkɑːmprəmaɪz/", pos: "noun/verb", meaning: "妥協/損害", example: "The two parties reached a compromise after long negotiations.", exampleCN: "經過長時間談判，雙方達成了妥協。" },
  { word: "Compulsory", phonetic: "/kəmˈpʌlsəri/", pos: "adj", meaning: "必修的/強制的", example: "Wearing a seatbelt is compulsory in this country.", exampleCN: "在這個國家，繫安全帶是強制的。" },
  { word: "Computation", phonetic: "/ˌkɑːmpjuˈteɪʃn/", pos: "noun", meaning: "計算", example: "Complex computations are performed by the computer.", exampleCN: "複雜的計算由電腦執行。" },
  { word: "Compute", phonetic: "/kəmˈpjuːt/", pos: "verb", meaning: "計算", example: "The total cost was computed to be $500.", exampleCN: "總費用計算為 500 美元。" },
  { word: "Conceal", phonetic: "/kənˈsiːl/", pos: "verb", meaning: "隱藏/隱瞞", example: "She tried to conceal her disappointment.", exampleCN: "她試圖掩飾她的失望。" },
  { word: "Concede", phonetic: "/kənˈsiːd/", pos: "verb", meaning: "承認/讓步", example: "The government conceded that the plan had failed.", exampleCN: "政府承認該計畫失敗了。" },
  { word: "Conceit", phonetic: "/kənˈsiːt/", pos: "noun", meaning: "自負/傲慢", example: "His conceit made him unpopular with his colleagues.", exampleCN: "他的自負使他在同事中不受歡迎。" },
  { word: "Conceive", phonetic: "/kənˈsiːv/", pos: "verb", meaning: "構想/懷孕/想像", example: "The project was originally conceived in 2020.", exampleCN: "該項目最初構思於 2020 年。" },
  { word: "Concentrate", phonetic: "/ˈkɑːnsntreɪt/", pos: "verb", meaning: "集中/濃縮", example: "I need a quiet place where I can concentrate on my work.", exampleCN: "我需要一個安靜的地方，以便專心工作。" },
  { word: "Concept", phonetic: "/ˈkɑːnsept/", pos: "noun", meaning: "概念/觀念", example: "Marketing is a relatively new concept in some countries.", exampleCN: "營銷在某些國家是一個相對較新的概念。" },
  { word: "Conception", phonetic: "/kənˈsepʃn/", pos: "noun", meaning: "觀念/受孕/構想", example: "He has no conception of how difficult the job is.", exampleCN: "他完全不知道這份工作有多難。" },
  { word: "Concern", phonetic: "/kənˈsɜːrn/", pos: "noun/verb", meaning: "關心/涉及/憂慮", example: "The report expresses concern about the environmental impact.", exampleCN: "該報告對環境影響表示擔憂。" },
  { word: "Concerted", phonetic: "/kənˈsɜːrtɪd/", pos: "adj", meaning: "齊心協力的/共同商定的", example: "We need to make a concerted effort to finish the project.", exampleCN: "我們需要齊心協力完成這個項目。" },
  { word: "Concession", phonetic: "/kənˈseʃn/", pos: "noun", meaning: "讓步/特許權", example: "The management made several concessions to the union.", exampleCN: "管理層向工會做出了一些讓步。" },
  { word: "Concise", phonetic: "/kənˈsaɪs/", pos: "adj", meaning: "簡潔的", example: "Please keep your report as concise as possible.", exampleCN: "請使您的報告盡可能簡潔。" },
  { word: "Conclude", phonetic: "/kənˈkluːd/", pos: "verb", meaning: "得出結論/結束/締結", example: "The research concluded that the treatment was effective.", exampleCN: "研究得出結論，該療法是有效的。" },
  { word: "Conclusion", phonetic: "/kənˈkluːʒn/", pos: "noun", meaning: "結論/結束", example: "I have come to the conclusion that we need a new approach.", exampleCN: "我得出的結論是，我們需要一種新方法。" },
  { word: "Conclusive", phonetic: "/kənˈkluːsɪv/", pos: "adj", meaning: "決定性的/最後的", example: "The evidence was not conclusive enough to make a decision.", exampleCN: "證據不足以做出決定。" },
  { word: "Concrete", phonetic: "/ˈkɑːŋkriːt/", pos: "adj/noun", meaning: "具體的/混凝土", example: "We need concrete evidence before we can take action.", exampleCN: "我們在採取行動之前需要具體的證據。" },
  { word: "Concur", phonetic: "/kənˈkɜːr/", pos: "verb", meaning: "同意/一致", example: "I concur with your opinion on this matter.", exampleCN: "我同意你對這件事的看法。" },
  { word: "Condemn", phonetic: "/kənˈdem/", pos: "verb", meaning: "譴責/判刑", example: "The terrorist attack was condemned by world leaders.", exampleCN: "恐怖襲擊遭到了世界領導人的譴責。" },
  { word: "Condense", phonetic: "/kənˈdens/", pos: "verb", meaning: "壓縮/濃縮", example: "The report was condensed into a single page.", exampleCN: "報告被壓縮成一頁。" },
  { word: "Condition", phonetic: "/kənˈdɪʃn/", pos: "noun/verb", meaning: "條件/狀況", example: "The car is in excellent condition despite its age.", exampleCN: "這輛車雖然老舊，但狀況非常好。" },
  { word: "Conditional", phonetic: "/kənˈdɪʃənl/", pos: "adj", meaning: "有條件的", example: "The offer is conditional on a satisfactory survey.", exampleCN: "該報價取決於滿意的調查。" },
  { word: "Conduct", phonetic: "/kənˈdʌkt/", pos: "verb/noun", meaning: "進行/引導/行為", example: "We are conducting a survey on customer satisfaction.", exampleCN: "我們正在進行一項客戶滿意度調查。" },
  { word: "Conductor", phonetic: "/kənˈdʌktər/", pos: "noun", meaning: "導體/導師/售票員/指揮家", example: "Copper is an excellent conductor of electricity.", exampleCN: "銅是優良的電導體。" },
  { word: "Confer", phonetic: "/kənˈfɜːr/", pos: "verb", meaning: "商討/授予", example: "The manager is conferring with his team about the plan.", exampleCN: "經理正與他的團隊商討計畫。" },
  { word: "Conference", phonetic: "/ˈkɑːnfərəns/", pos: "noun", meaning: "會議", example: "The international conference was held in Paris this year.", exampleCN: "今年的國際會議在巴黎舉行。" },
  { word: "Confess", phonetic: "/kənˈfes/", pos: "verb", meaning: "承認/懺悔", example: "He confessed that he had made a mistake.", exampleCN: "他承認他犯了一個錯誤。" },
  { word: "Confidence", phonetic: "/ˈkɑːnfɪdəns/", pos: "noun", meaning: "信心/秘密", example: "The investors have confidence in the company's future.", exampleCN: "投資者對公司的未來充滿信心。" },
  { word: "Confident", phonetic: "/ˈkɑːnfɪdənt/", pos: "adj", meaning: "有信心的", example: "She is confident that she will get the job.", exampleCN: "她有信心會得到這份工作。" },
  { word: "Confidential", phonetic: "/ˌkɑːnfɪˈdenʃl/", pos: "adj", meaning: "機密的", example: "This document contains highly confidential information.", exampleCN: "本文件包含高度機密的信息。" },
  { word: "Configuration", phonetic: "/kənˌfɪɡjəˈreɪʃn/", pos: "noun", meaning: "配置/結構", example: "The software requires a specific hardware configuration.", exampleCN: "該軟體需要特定的硬件配置。" },
  { word: "Confine", phonetic: "/kənˈfaɪn/", pos: "verb", meaning: "限制/監禁", example: "Please confine your remarks to the topic under discussion.", exampleCN: "請將您的發言限制在討論的主題內。" },
  { word: "Confirm", phonetic: "/kənˈfɜːrm/", pos: "verb", meaning: "確認/證實", example: "I would like to confirm my flight reservation.", exampleCN: "我想確認我的航班預訂。" },
  { word: "Confirmation", phonetic: "/ˌkɑːnfərˈmeɪʃn/", pos: "noun", meaning: "確認/證實", example: "We are waiting for confirmation of the deal.", exampleCN: "我們正在等待交易的確認。" },
  { word: "Conflict", phonetic: "/ˈkɑːnflɪkt/", pos: "noun/verb", meaning: "衝突/矛盾", example: "There is a conflict between the two versions of the story.", exampleCN: "故事的兩個版本之間存在衝突。" },
  { word: "Conform", phonetic: "/kənˈfɔːrm/", pos: "verb", meaning: "符合/遵照", example: "All products must conform to safety regulations.", exampleCN: "所有產品必須符合安全規定。" },
  { word: "Confront", phonetic: "/kənˈfrʌnt/", pos: "verb", meaning: "面臨/對抗", example: "The company is confronting a serious financial crisis.", exampleCN: "公司正面臨嚴重的財務危機。" },
  { word: "Confuse", phonetic: "/kənˈfjuːz/", pos: "verb", meaning: "使困惑/混淆", example: "The complex instructions confused many users.", exampleCN: "複雜的說明使許多用戶感到困惑。" },
  { word: "Confusion", phonetic: "/kənˈfjuːʒn/", pos: "noun", meaning: "困惑/混亂", example: "There was some confusion about the new rules.", exampleCN: "對新規則存在一些困惑。" },
  { word: "Congenial", phonetic: "/kənˈdʒiːniəl/", pos: "adj", meaning: "意氣相投的/友好的", example: "She find the work environment very congenial.", exampleCN: "她覺得工作環境非常愉快。" },
  { word: "Congested", phonetic: "/kənˈdʒestɪd/", pos: "adj", meaning: "擁擠的/堵塞的", example: "The city streets are often congested during rush hour.", exampleCN: "尖峰時段城市街道經常擁堵。" },
  { word: "Congestion", phonetic: "/kənˈdʒestʃən/", pos: "noun", meaning: "擁擠/堵塞", example: "The new bridge aims to reduce traffic congestion.", exampleCN: "新橋旨在減少交通擁堵。" },
  { word: "Congratulate", phonetic: "/kənˈɡrætʃuleɪt/", pos: "verb", meaning: "祝賀", example: "I want to congratulate you on your promotion.", exampleCN: "我想祝賀你升職。" },
  { word: "Congregate", phonetic: "/ˈkɑːŋɡrɪɡeɪt/", pos: "verb", meaning: "聚集", example: "People congregated in the square to hear the news.", exampleCN: "人們聚集在廣場聽取新聞。" },
  { word: "Constraint", phonetic: "/kənˈstreɪnt/", pos: "noun", meaning: "限制/約束", example: "Financial constraints have limited our expansion plans.", exampleCN: "資金限制縮減了我們的擴張計畫。" },

  // --- 301-400 ---
  { word: "Consult", phonetic: "/kənˈsʌlt/", pos: "verb", meaning: "諮詢/商討", example: "You should consult a lawyer before signing the contract.", exampleCN: "在簽署合同之前，你應該諮詢律師。" },
  { word: "Consultant", phonetic: "/kənˈsʌltənt/", pos: "noun", meaning: "顧問", example: "The firm hired a marketing consultant to improve sales.", exampleCN: "該公司聘請了一位營銷顧問來提高銷售額。" },
  { word: "Consumption", phonetic: "/kənˈsʌmpʃn/", pos: "noun", meaning: "消耗/消費", example: "The fuel consumption of this car is very low.", exampleCN: "這輛汽車的油耗非常低。" },
  { word: "Contact", phonetic: "/ˈkɑːntækt/", pos: "verb/noun", meaning: "聯繫/接觸", example: "Please feel free to contact me if you have any questions.", exampleCN: "如有任何問題，請隨時與我聯繫。" },
  { word: "Contemporary", phonetic: "/kənˈtempəreri/", pos: "adj", meaning: "當代的/現代的", example: "The museum features contemporary art from around the world.", exampleCN: "這家博物館展出世界各地的當代藝術。" },
  { word: "Contingency", phonetic: "/kənˈtɪndʒənsi/", pos: "noun", meaning: "偶然性/意外事故", example: "We need a contingency plan in case the project fails.", exampleCN: "我們需要一個應急計畫以防項目失敗。" },
  { word: "Contractor", phonetic: "/ˈkɑːntræktər/", pos: "noun", meaning: "承包商", example: "The electrical work was done by an outside contractor.", exampleCN: "電力工程是由外部承包商完成的。" },
  { word: "Contribute", phonetic: "/kənˈtrɪbjuːt/", pos: "verb", meaning: "貢獻/促成", example: "Everyone was asked to contribute to the discussion.", exampleCN: "每個人都被要求參與討論並發表意見。" },
  { word: "Convenient", phonetic: "/kənˈviːniənt/", pos: "adj", meaning: "方便的", example: "The office is in a very convenient location near the station.", exampleCN: "辦公室位於車站附近，位置非常方便。" },
  { word: "Convey", phonetic: "/kənˈveɪ/", pos: "verb", meaning: "傳達/表達", example: "Please convey my apologies to the manager.", exampleCN: "請向經理轉達我的歉意。" },
  { word: "Convince", phonetic: "/kənˈvɪns/", pos: "verb", meaning: "說服/使相信", example: "I tried to convince him to join our team.", exampleCN: "我試圖說服他加入我們的團隊。" },
  { word: "Cooperation", phonetic: "/koʊˌɑːpəˈreɪʃn/", pos: "noun", meaning: "合作/協作", example: "We appreciate your cooperation in this matter.", exampleCN: "我們感謝您在此事上的合作。" },
  { word: "Coordinate", phonetic: "/koʊˈɔːrdɪneɪt/", pos: "verb", meaning: "協調", example: "We need to coordinate our efforts to finish on time.", exampleCN: "我們需要協調努力，以便準時完成。" },
  { word: "Corporation", phonetic: "/ˌkɔːrpəˈreɪʃn/", pos: "noun", meaning: "大企業/法人", example: "He works for a multinational corporation.", exampleCN: "他在一家跨國企業工作。" },
  { word: "Correspondence", phonetic: "/ˌkɔːrəˈspɑːndəns/", pos: "noun", meaning: "通信/信件", example: "The secretary handles all the business correspondence.", exampleCN: "秘書處理所有的商務信件。" },
  { word: "Costly", phonetic: "/ˈkɔːstli/", pos: "adj", meaning: "昂貴的/代價高的", example: "Mistakes in the design can be very costly.", exampleCN: "設計上的錯誤代價可能非常昂貴。" },
  { word: "Counsel", phonetic: "/ˈkaʊnsl/", pos: "noun/verb", meaning: "建議/法律顧問", example: "He sought legal counsel before making a decision.", exampleCN: "他在做決定前諮詢了法律顧問。" },
  { word: "Counterfeit", phonetic: "/ˈkaʊntərfɪt/", pos: "adj/noun", meaning: "偽造的/假貨", example: "It is illegal to sell counterfeit designer goods.", exampleCN: "販售偽造的名牌貨是違法的。" },
  { word: "Courier", phonetic: "/ˈkʊriər/", pos: "noun", meaning: "快遞員/信使", example: "The documents were sent by a private courier service.", exampleCN: "文件是透過私營快遞公司寄出的。" },
  { word: "Coverage", phonetic: "/ˈkʌvərɪdʒ/", pos: "noun", meaning: "保險範圍/報導", example: "Does your insurance policy provide medical coverage?", exampleCN: "你的保險單提供醫療保障嗎？" },
  { word: "Credentials", phonetic: "/krəˈdenʃlz/", pos: "noun", meaning: "憑據/證書", example: "You need to show your credentials to enter the building.", exampleCN: "你需要出示證件才能進入大樓。" },
  { word: "Credit", phonetic: "/ˈkredɪt/", pos: "noun/verb", meaning: "信用/功勞", example: "The bank refused to extend his credit limit.", exampleCN: "銀行拒絕調高他的信用額度。" },
  { word: "Criterion", phonetic: "/kraɪˈtɪriən/", pos: "noun", meaning: "標準/準則", example: "Academic ability is not the only criterion for the job.", exampleCN: "學術能力並不是這份工作的唯一標準。" },
  { word: "Crucial", phonetic: "/ˈkruːʃl/", pos: "adj", meaning: "至關重要的", example: "Good communication is crucial for a successful marriage.", exampleCN: "良好的溝通對成功的婚姻至關重要。" },
  { word: "Currency", phonetic: "/ˈkɜːrənsi/", pos: "noun", meaning: "貨幣/流通", example: "You can exchange your currency at the airport bank.", exampleCN: "你可以在機場銀行兌換貨幣。" },
  { word: "Current", phonetic: "/ˈkɜːrənt/", pos: "adj", meaning: "目前的/現行的", example: "Under current regulations, smoking is not allowed here.", exampleCN: "根據現行規定，這裡禁止吸菸。" },
  { word: "Customize", phonetic: "/ˈkʌstəmaɪz/", pos: "verb", meaning: "訂製/客製化", example: "The software can be customized to meet your needs.", exampleCN: "該軟體可以根據您的需求進行訂製。" },
  { word: "Deadline", phonetic: "/ˈdedlaɪn/", pos: "noun", meaning: "截止日期", example: "We are working hard to meet the Friday deadline.", exampleCN: "我們正努力趕上週五的截止日期。" },
  { word: "Debate", phonetic: "/dɪˈbeɪt/", pos: "noun/verb", meaning: "辯論/爭論", example: "There has been much debate about the new law.", exampleCN: "關於這項新法律有很多爭議。" },
  { word: "Debt", phonetic: "/det/", pos: "noun", meaning: "債務", example: "He is trying to pay off all his gambling debts.", exampleCN: "他正試圖還清所有的賭債。" },
  { word: "Decade", phonetic: "/ˈdekeɪd/", pos: "noun", meaning: "十年", example: "The company has grown significantly over the last decade.", exampleCN: "該公司在過去十年中發展迅速。" },
  { word: "Declare", phonetic: "/dɪˈkler/", pos: "verb", meaning: "宣佈/申報", example: "You must declare all your income to the tax authorities.", exampleCN: "你必須向稅務部門申報所有收入。" },
  { word: "Decline", phonetic: "/dɪˈklaɪn/", pos: "verb/noun", meaning: "下降/拒絕", example: "Sales have continued to decline over the last quarter.", exampleCN: "銷量在上一季度持續下降。" },
  { word: "Dedicate", phonetic: "/ˈdedɪkeɪt/", pos: "verb", meaning: "奉獻/致力於", example: "She dedicated her life to helping the poor.", exampleCN: "她一生致力於幫助窮人。" },
  { word: "Deduct", phonetic: "/dɪˈdʌkt/", pos: "verb", meaning: "扣除", example: "Tax will be deducted directly from your salary.", exampleCN: "稅金將直接從你的薪水中扣除。" },
  { word: "Defect", phonetic: "/ˈdiːfekt/", pos: "noun", meaning: "瑕疵/缺陷", example: "There is a slight defect in the manufacturing process.", exampleCN: "製造過程中有一個微小的缺陷。" },
  { word: "Deficit", phonetic: "/ˈdefɪsɪt/", pos: "noun", meaning: "赤字/虧損", example: "The trade deficit has increased this year.", exampleCN: "今年的貿易赤字增加了。" },
  { word: "Degree", phonetic: "/dɪˈɡriː/", pos: "noun", meaning: "學位/程度", example: "He has a master's degree in business administration.", exampleCN: "他擁有工商管理碩士學位。" },
  { word: "Delay", phonetic: "/dɪˈleɪ/", pos: "noun/verb", meaning: "延遲", example: "The flight was delayed due to heavy fog.", exampleCN: "由於大霧，航班延誤了。" },
  { word: "Delegate", phonetic: "/ˈdelɪɡət/", pos: "noun/verb", meaning: "代表/委派", example: "The manager needs to delegate more tasks to his staff.", exampleCN: "經理需要把更多任務交給下屬去做。" },
  { word: "Deliberate", phonetic: "/dɪˈlɪbərət/", pos: "adj", meaning: "故意的/審慎的", example: "It was a deliberate attempt to deceive the public.", exampleCN: "這是一次蓄意欺騙公眾的企圖。" },
  { word: "Delicate", phonetic: "/ˈdelɪkət/", pos: "adj", meaning: "脆弱的/精緻的", example: "The negotiations are in a very delicate stage.", exampleCN: "談判正處於非常微妙的階段。" },
  { word: "Delivery", phonetic: "/dɪˈlɪvəri/", pos: "noun", meaning: "運送/遞送", example: "We offer free delivery on orders over $50.", exampleCN: "訂單滿 50 美元我們提供免費送貨。" },
  { word: "Demand", phonetic: "/dɪˈmænd/", pos: "noun/verb", meaning: "要求/需求", example: "There is a high demand for skilled engineers.", exampleCN: "對熟練工程師的需求很高。" },
  { word: "Demonstrate", phonetic: "/ˈdemənstreɪt/", pos: "verb", meaning: "證明/展示", example: "The study demonstrates the link between poverty and crime.", exampleCN: "這項研究證明了貧困與犯罪之間的聯繫。" },
  { word: "Deny", phonetic: "/dɪˈnaɪ/", pos: "verb", meaning: "否認/拒絕", example: "The suspect denied any involvement in the robbery.", exampleCN: "嫌疑人否認參與了搶劫。" },
  { word: "Department", phonetic: "/dɪˈpɑːrtmənt/", pos: "noun", meaning: "部門", example: "Which department do you work in?", exampleCN: "你在哪個部門工作？" },
  { word: "Departure", phonetic: "/dɪˈpɑːrtʃər/", pos: "noun", meaning: "出發/離開", example: "Our departure was delayed by two hours.", exampleCN: "我們的出發時間被推遲了兩個小時。" },
  { word: "Dependable", phonetic: "/dɪˈpendəbl/", pos: "adj", meaning: "可靠的", example: "We need a dependable person for this job.", exampleCN: "這份工作我們需要一個可靠的人。" },
  { word: "Deposit", phonetic: "/dɪˈpɑːzɪt/", pos: "noun/verb", meaning: "存款/押金", example: "You need to pay a deposit of one month's rent.", exampleCN: "你需要支付一個月的租金作為押金。" },
  { word: "Depreciation", phonetic: "/dɪˌpriːʃiˈeɪʃn/", pos: "noun", meaning: "貶值/折舊", example: "The currency has suffered a sharp depreciation.", exampleCN: "該貨幣大幅貶值。" },
  { word: "Describe", phonetic: "/dɪˈskraɪb/", pos: "verb", meaning: "描述", example: "Can you describe the man you saw?", exampleCN: "你能描述一下你看到的那個男人嗎？" },
  { word: "Description", phonetic: "/dɪˈskrɪpʃn/", pos: "noun", meaning: "描述", example: "Please provide a detailed description of the incident.", exampleCN: "請提供事件的詳細描述。" },
  { word: "Deserve", phonetic: "/dɪˈzɜːrv/", pos: "verb", meaning: "值得/應得", example: "They deserve to win for all their hard work.", exampleCN: "他們付出了那麼多努力，理應獲勝。" },
  { word: "Designate", phonetic: "/ˈdezɪɡneɪt/", pos: "verb", meaning: "指定/指派", example: "This area has been designated as a non-smoking zone.", exampleCN: "該區域已被指定為禁菸區。" },
  { word: "Despite", phonetic: "/dɪˈspaɪt/", pos: "prep", meaning: "儘管", example: "Despite the rain, we enjoyed our picnic.", exampleCN: "儘管下雨，我們野餐還是玩得很開心。" },
  { word: "Destination", phonetic: "/ˌdestɪˈneɪʃn/", pos: "noun", meaning: "目的地", example: "Hawaii is a popular destination for tourists.", exampleCN: "夏威夷是著名的旅遊勝地。" },
  { word: "Detach", phonetic: "/dɪˈtætʃ/", pos: "verb", meaning: "分開/拆卸", example: "Please detach the coupon and mail it to us.", exampleCN: "請撕下優惠券並寄回給我們。" },
  { word: "Detail", phonetic: "/ˈdiːteɪl/", pos: "noun/verb", meaning: "細節/詳述", example: "The report contains all the details of the investigation.", exampleCN: "報告包含了調查的所有細節。" },
  { word: "Detect", phonetic: "/dɪˈtekt/", pos: "verb", meaning: "偵測/發現", example: "Smoke detectors can detect fires early.", exampleCN: "煙霧偵測器可以儘早發現火災。" },
  { word: "Determine", phonetic: "/dɪˈtɜːrmɪn/", pos: "verb", meaning: "決定/確定", example: "The court will determine the outcome of the case.", exampleCN: "法院將決定此案的結果。" },
  { word: "Develop", phonetic: "/dɪˈveləp/", pos: "verb", meaning: "開發/發展", example: "The company is developing a new type of battery.", exampleCN: "該公司正在開發一種新型電池。" },
  { word: "Device", phonetic: "/dɪˈvaɪs/", pos: "noun", meaning: "裝置/設備", example: "The device is used to measure heart rate.", exampleCN: "該裝置用於測量心率。" },
  { word: "Devote", phonetic: "/dɪˈvoʊt/", pos: "verb", meaning: "奉獻/致力於", example: "He devotes all his spare time to gardening.", exampleCN: "他把所有的業餘時間都花在園藝上。" },
  { word: "Diagnosis", phonetic: "/ˌdaɪəɡˈnoʊsɪs/", pos: "noun", meaning: "診斷", example: "The doctor made a diagnosis of the patient's illness.", exampleCN: "醫生對病人的疾病做出了診斷。" },
  { word: "Diagram", phonetic: "/ˈdaɪəɡræm/", pos: "noun", meaning: "圖表/圖解", example: "The diagram shows how the engine works.", exampleCN: "這張圖展示了引擎的工作原理。" },
  { word: "Dialect", phonetic: "/ˈdaɪəlekt/", pos: "noun", meaning: "方言", example: "People in the north speak a different dialect.", exampleCN: "北方人說的是不同的方言。" },
  { word: "Dialogue", phonetic: "/ˈdaɪəlɔːɡ/", pos: "noun", meaning: "對話", example: "The two countries are engaged in a constructive dialogue.", exampleCN: "兩國正在進行建設性對話。" },
  { word: "Diamond", phonetic: "/ˈdaɪəmənd/", pos: "noun", meaning: "鑽石", example: "She is wearing a diamond necklace.", exampleCN: "她戴著一條鑽石項鍊。" },
  { word: "Diary", phonetic: "/ˈdaɪəri/", pos: "noun", meaning: "日記/日誌", example: "He kept a diary while he was traveling.", exampleCN: "他在旅行期間寫日記。" },
  { word: "Dictionary", phonetic: "/ˈdɪkʃəneri/", pos: "noun", meaning: "字典", example: "If you don't know the word, look it up in a dictionary.", exampleCN: "如果你不認識這個字，就查查字典。" },
  { word: "Differ", phonetic: "/ˈdɪfər/", pos: "verb", meaning: "不同/有區別", example: "Opinions differ on how to solve the problem.", exampleCN: "關於如何解決這個問題存在不同意見。" },
  { word: "Digital", phonetic: "/ˈdɪdʒɪtl/", pos: "adj", meaning: "數位化的", example: "Most people now own a digital camera.", exampleCN: "現在大多數人都擁有數位相機。" },
  { word: "Diligence", phonetic: "/ˈdɪlɪdʒəns/", pos: "noun", meaning: "勤勉/勤奮", example: "His diligence was rewarded with a promotion.", exampleCN: "他的勤奮換來了升職。" },
  { word: "Dilute", phonetic: "/daɪˈluːt/", pos: "verb", meaning: "稀釋", example: "Dilute the juice with water before drinking it.", exampleCN: "喝果汁前先用水稀釋。" },
  { word: "Diminish", phonetic: "/dɪˈmɪnɪʃ/", pos: "verb", meaning: "減少/降低", example: "The supply of natural resources is diminishing.", exampleCN: "自然資源的供應正在減少。" },
  { word: "Diploma", phonetic: "/dɪˈploʊmə/", pos: "noun", meaning: "文憑", example: "She received her high school diploma in June.", exampleCN: "她在六月拿到了高中畢業證書。" },
  { word: "Diplomatic", phonetic: "/ˌdɪpləˈmætɪk/", pos: "adj", meaning: "外交的/圓滑的", example: "He handled the situation with great diplomatic skill.", exampleCN: "他以高超的外交手段處理了這種情況。" },
  { word: "Direction", phonetic: "/dəˈrekʃn/", pos: "noun", meaning: "方向/指令", example: "Which direction are you going in?", exampleCN: "你要去哪個方向？" },
  { word: "Director", phonetic: "/dəˈrektər/", pos: "noun", meaning: "主管/導演/董事", example: "The board of directors met once a quarter.", exampleCN: "董事會每季度召開一次會議。" },
  { word: "Directory", phonetic: "/dəˈrektəri/", pos: "noun", meaning: "名錄/目錄", example: "You can find his number in the telephone directory.", exampleCN: "你可以在電話簿中找到他的號碼。" },
  { word: "Disability", phonetic: "/ˌdɪsəˈbɪləti/", pos: "noun", meaning: "殘疾", example: "The building has facilities for people with disabilities.", exampleCN: "大樓內設有身障人士設施。" },
  { word: "Disadvantage", phonetic: "/ˌdɪsədˈvæntɪdʒ/", pos: "noun", meaning: "劣勢/缺點", example: "The lack of experience is a major disadvantage.", exampleCN: "缺乏經驗是一個主要的缺點。" },
  { word: "Disagree", phonetic: "/ˌdɪsəˈɡriː/", pos: "verb", meaning: "不同意", example: "I strongly disagree with your proposal.", exampleCN: "我強烈反對你的提議。" },
  { word: "Disappoint", phonetic: "/ˌdɪsəˈpɔɪnt/", pos: "verb", meaning: "使失望", example: "The movie disappointed many people.", exampleCN: "這部電影讓很多人感到失望。" },
  { word: "Disapproval", phonetic: "/ˌdɪsəˈpruːvl/", pos: "noun", meaning: "反對/不贊成", example: "He showed his disapproval by shaking his head.", exampleCN: "他搖搖頭表示反對。" },
  { word: "Disaster", phonetic: "/dɪˈzæstər/", pos: "noun", meaning: "災難", example: "The earthquake was a major natural disaster.", exampleCN: "地震是一場嚴重的自然災害。" },
  { word: "Discard", phonetic: "/dɪˈskɑːrd/", pos: "verb", meaning: "丟棄/拋棄", example: "Discard the old newspapers in the recycling bin.", exampleCN: "將舊報紙丟進回收箱。" },
  { word: "Discharge", phonetic: "/dɪsˈtʃɑːrdʒ/", pos: "verb/noun", meaning: "解僱/排放/履行", example: "The factory was fined for discharging waste into the river.", exampleCN: "該工廠因向河流排放廢物而被罰款。" },
  { word: "Discipline", phonetic: "/ˈdɪsəplɪn/", pos: "noun/verb", meaning: "紀律/學科", example: "The teacher struggled to maintain discipline in the class.", exampleCN: "老師努力維持課堂紀律。" },
  { word: "Disclose", phonetic: "/dɪsˈkloʊz/", pos: "verb", meaning: "揭露/透露", example: "The company refused to disclose its financial secrets.", exampleCN: "公司拒絕透露其財務秘密。" },
  { word: "Discount", phonetic: "/ˈdɪskaʊnt/", pos: "noun/verb", meaning: "折扣", example: "We offer a 10% discount to regular customers.", exampleCN: "我們為老客戶提供 10% 的折扣。" },
  { word: "Discourage", phonetic: "/dɪˈskɜːrɪdʒ/", pos: "verb", meaning: "阻止/使沮喪", example: "Don't let failures discourage you.", exampleCN: "不要讓失敗使你沮喪。" },
  { word: "Discreet", phonetic: "/dɪˈskriːt/", pos: "adj", meaning: "謹慎的", example: "He was very discreet about his personal life.", exampleCN: "他對自己的私生活非常謹慎。" },
  { word: "Discrepancy", phonetic: "/dɪˈskrepənsi/", pos: "noun", meaning: "差異/矛盾", example: "There is a discrepancy between the two reports.", exampleCN: "兩份報告之間存在差異。" },
  { word: "Discretion", phonetic: "/dɪˈskreʃn/", pos: "noun", meaning: "謹慎/決定權", example: "The manager has the discretion to offer a discount.", exampleCN: "經理有權決定是否提供折扣。" },
  { word: "Discriminate", phonetic: "/dɪˈskrɪmɪneɪt/", pos: "verb", meaning: "歧視/辨別", example: "It is illegal to discriminate on the basis of gender.", exampleCN: "根據性別進行歧視是違法的。" },
  { word: "Discuss", phonetic: "/dɪˈskʌs/", pos: "verb", meaning: "討論", example: "We need to discuss the details of the contract.", exampleCN: "我們需要討論合同的細節。" },
  { word: "Discussion", phonetic: "/dɪˈskʌʃn/", pos: "noun", meaning: "討論", example: "The proposal is currently under discussion.", exampleCN: "該提案目前正在討論中。" },
  { word: "Disease", phonetic: "/dɪˈziːz/", pos: "noun", meaning: "疾病", example: "They are trying to find a cure for the disease.", exampleCN: "他們正在努力尋找治愈這種疾病的方法。" },

  // --- 401-500 ---
  { word: "Dismiss", phonetic: "/dɪsˈmɪs/", pos: "verb", meaning: "解僱/駁回", example: "He was dismissed from his job for being late.", exampleCN: "他因遲到被解僱。" },
  { word: "Dispatch", phonetic: "/dɪˈspætʃ/", pos: "verb/noun", meaning: "派遣/發送", example: "The goods will be dispatched tomorrow.", exampleCN: "貨物將於明天發出。" },
  { word: "Display", phonetic: "/dɪˈspleɪ/", pos: "verb/noun", meaning: "顯示/陳列", example: "The store has a wide display of laptops.", exampleCN: "這家商店展示了各式各樣的手提電腦。" },
  { word: "Disposable", phonetic: "/dɪˈspoʊzəbl/", pos: "adj", meaning: "用完即丟的/可支配的", example: "We should reduce the use of disposable plastic.", exampleCN: "我們應該減少使用拋棄式塑膠。" },
  { word: "Disposal", phonetic: "/dɪˈspoʊzl/", pos: "noun", meaning: "處理/處置", example: "Waste disposal is a major problem in big cities.", exampleCN: "廢物處理是大城市的一個主要問題。" },
  { word: "Dispute", phonetic: "/ˈdɪspjuːt/", pos: "noun/verb", meaning: "爭執/糾紛", example: "They are trying to settle the border dispute.", exampleCN: "他們正在努力解決邊界糾紛。" },
  { word: "Disqualify", phonetic: "/dɪsˈkwɑːlɪfaɪ/", pos: "verb", meaning: "取消資格", example: "He was disqualified from the race for cheating.", exampleCN: "他因作弊而被取消了參賽資格。" },
  { word: "Disregard", phonetic: "/ˌdɪsrɪˈɡɑːrd/", pos: "verb/noun", meaning: "忽視/不理會", example: "Please disregard the previous email.", exampleCN: "請忽略之前的電子郵件。" },
  { word: "Disrupt", phonetic: "/dɪsˈrʌpt/", pos: "verb", meaning: "打斷/中斷", example: "The meeting was disrupted by a power outage.", exampleCN: "會議因停電而中斷。" },
  { word: "Dissatisfaction", phonetic: "/ˌdɪsˌsætɪsˈfækʃn/", pos: "noun", meaning: "不滿", example: "There is widespread dissatisfaction with the new policy.", exampleCN: "大眾對新政策普遍感到不滿。" },
  { word: "Disseminate", phonetic: "/dɪˈsemɪneɪt/", pos: "verb", meaning: "散佈/傳播", example: "The internet allows us to disseminate information quickly.", exampleCN: "互聯網使我們能夠快速傳播信息。" },
  { word: "Distinct", phonetic: "/dɪˈstɪŋkt/", pos: "adj", meaning: "明顯的/不同的", example: "There is a distinct possibility that we will win.", exampleCN: "我們很有可能會贏。" },
  { word: "Distinguish", phonetic: "/dɪˈstɪŋɡwɪʃ/", pos: "verb", meaning: "辨別/區別", example: "It's difficult to distinguish between the two twins.", exampleCN: "很難區分這對雙胞胎。" },
  { word: "Distort", phonetic: "/dɪˈstɔːrt/", pos: "verb", meaning: "扭曲/歪曲", example: "The media often distorts the truth.", exampleCN: "媒體經常歪曲事實。" },
  { word: "Distribute", phonetic: "/dɪˈstrɪbjuːt/", pos: "verb", meaning: "分配/分發", example: "The leaflets were distributed in the street.", exampleCN: "傳單在街上分發。" },
  { word: "Distribution", phonetic: "/ˌdɪstrɪˈbjuːʃn/", pos: "noun", meaning: "分配/銷售通路", example: "The company has a wide distribution network.", exampleCN: "該公司擁有廣泛的銷售網絡。" },
  { word: "Diverse", phonetic: "/daɪˈvɜːrs/", pos: "adj", meaning: "多樣的/不同的", example: "The city has a very diverse population.", exampleCN: "這個城市的人口非常多樣化。" },
  { word: "Diversify", phonetic: "/daɪˈvɜːrsɪfaɪ/", pos: "verb", meaning: "多樣化", example: "The company plans to diversify its business.", exampleCN: "公司計劃使其業務多樣化。" },
  { word: "Division", phonetic: "/dɪˈvɪʒn/", pos: "noun", meaning: "部門/除法", example: "He works in the sales division.", exampleCN: "他在銷售部門工作。" },
  { word: "Document", phonetic: "/ˈdɑːkjumənt/", pos: "noun/verb", meaning: "文件/紀錄", example: "Please sign the document and return it to us.", exampleCN: "請在文件上簽字並寄回給我們。" },
  { word: "Documentary", phonetic: "/ˌdɑːkjuˈmentri/", pos: "noun", meaning: "紀錄片", example: "I watched an interesting documentary about nature.", exampleCN: "我看了一部關於自然的有趣紀錄片。" },
  { word: "Domestic", phonetic: "/dəˈmestɪk/", pos: "adj", meaning: "國內的/家庭的", example: "Domestic flights leave from Terminal 1.", exampleCN: "國內航班從 1 號航站樓起飛。" },
  { word: "Dominate", phonetic: "/ˈdɑːmɪneɪt/", pos: "verb", meaning: "主導/支配", example: "The company dominates the local market.", exampleCN: "這家公司在當地市場佔主導地位。" },
  { word: "Donation", phonetic: "/doʊˈneɪʃn/", pos: "noun", meaning: "捐款", example: "We made a small donation to the local charity.", exampleCN: "我們向當地的慈善機構捐了一小筆錢。" },
  { word: "Donor", phonetic: "/ˈdoʊnər/", pos: "noun", meaning: "捐贈者", example: "The anonymous donor gave a million dollars.", exampleCN: "那位匿名捐贈者捐了一百萬美元。" },
  { word: "Dormitory", phonetic: "/ˈdɔːrmətɔːri/", pos: "noun", meaning: "宿舍", example: "Many students live in the university dormitory.", exampleCN: "許多學生住在大學宿舍裡。" },
  { word: "Dose", phonetic: "/doʊs/", pos: "noun", meaning: "劑量", example: "Don't exceed the recommended dose of medicine.", exampleCN: "不要超過建議的藥物劑量。" },
  { word: "Drastic", phonetic: "/ˈdræstɪk/", pos: "adj", meaning: "劇烈的/嚴厲的", example: "We need to take drastic measures to save money.", exampleCN: "我們需要採取嚴厲措施來省錢。" },
  { word: "Drawback", phonetic: "/ˈdrɔːbæk/", pos: "noun", meaning: "缺點/不利條件", example: "The only drawback of the plan is the cost.", exampleCN: "這個計畫唯一的缺點就是成本。" },
  { word: "Dream", phonetic: "/driːm/", pos: "noun/verb", meaning: "夢想", example: "His dream is to travel around the world.", exampleCN: "他的夢想是環遊世界。" },
  { word: "Dress", phonetic: "/dres/", pos: "noun/verb", meaning: "洋裝/穿衣", example: "The office has a smart-casual dress code.", exampleCN: "辦公室要求穿著體面的便裝。" },
  { word: "Drift", phonetic: "/drɪft/", pos: "verb/noun", meaning: "漂流/偏離", example: "The ship began to drift toward the shore.", exampleCN: "船開始向岸邊漂流。" },
  { word: "Drill", phonetic: "/drɪl/", pos: "noun/verb", meaning: "鑽頭/操練", example: "We had a fire drill yesterday morning.", exampleCN: "我們昨天早上進行了消防演習。" },
  { word: "Drink", phonetic: "/drɪŋk/", pos: "verb/noun", meaning: "喝/飲料", example: "I usually drink coffee in the morning.", exampleCN: "我通常在早上喝咖啡。" },
  { word: "Drive", phonetic: "/draɪv/", pos: "verb/noun", meaning: "駕駛/推動力", example: "Her drive for success is very strong.", exampleCN: "她追求成功的推動力非常強。" },
  { word: "Drop", phonetic: "/drɑːp/", pos: "verb/noun", meaning: "落下/下降", example: "There was a sudden drop in temperature.", exampleCN: "氣溫突然下降。" },
  { word: "Drought", phonetic: "/draʊt/", pos: "noun", meaning: "乾旱", example: "The farmers are worried about the severe drought.", exampleCN: "農民們擔心嚴重的乾旱。" },
  { word: "Drug", phonetic: "/drʌɡ/", pos: "noun", meaning: "藥物", example: "The doctor prescribed a new drug for the infection.", exampleCN: "醫生為感染開了一種新藥。" },
  { word: "Dual", phonetic: "/ˈduːəl/", pos: "adj", meaning: "雙重的", example: "He has dual citizenship in the UK and USA.", exampleCN: "他擁有英國和美國的雙重國籍。" },
  { word: "Due", phonetic: "/duː/", pos: "adj", meaning: "到期的/應有的", example: "The report is due next Friday.", exampleCN: "報告將於下週五到期。" },
  { word: "Dull", phonetic: "/dʌl/", pos: "adj", meaning: "無趣的/遲鈍的", example: "The speech was long and dull.", exampleCN: "演講又長又無聊。" },
  { word: "Durable", phonetic: "/ˈdʊrəbl/", pos: "adj", meaning: "耐用的", example: "This fabric is very durable and easy to clean.", exampleCN: "這種布料非常耐用且易於清潔。" },
  { word: "Duration", phonetic: "/duˈreɪʃn/", pos: "noun", meaning: "持續時間", example: "The course will be two weeks in duration.", exampleCN: "這門課程為期兩週。" },
  { word: "Duty", phonetic: "/ˈduːti/", pos: "noun", meaning: "責任/稅", example: "It is your duty to report any suspicious activity.", exampleCN: "舉報任何可疑活動是你的責任。" },
  { word: "Dynamic", phonetic: "/daɪˈnæmɪk/", pos: "adj", meaning: "有活力的", example: "We need a dynamic leader for our team.", exampleCN: "我們的團隊需要一位充滿活力的領導者。" },
  { word: "Eager", phonetic: "/ˈiːɡər/", pos: "adj", meaning: "渴望的", example: "The children were eager to open their presents.", exampleCN: "孩子們渴望打開他們的禮物。" },
  { word: "Earn", phonetic: "/ɜːrn/", pos: "verb", meaning: "賺取/贏得", example: "She earns a high salary as a software engineer.", exampleCN: "她身為軟體工程師，薪水很高。" },
  { word: "Earnings", phonetic: "/ˈɜːrnɪŋz/", pos: "noun", meaning: "收益/利潤", example: "The company's earnings have increased this year.", exampleCN: "公司的利潤今年有所增加。" },
  { word: "Ease", phonetic: "/iːz/", pos: "noun/verb", meaning: "容易/減輕", example: "The software was designed for ease of use.", exampleCN: "該軟體的設計宗旨是易於使用。" },
  { word: "Echo", phonetic: "/ˈekoʊ/", pos: "noun/verb", meaning: "回音/附和", example: "His views echo those of the prime minister.", exampleCN: "他的觀點與首相的觀點一致。" },
  { word: "Economic", phonetic: "/ˌekəˈnɑːmɪk/", pos: "adj", meaning: "經濟的", example: "The country is facing an economic crisis.", exampleCN: "該國正面臨經濟危機。" },
  { word: "Economical", phonetic: "/ˌekəˈnɪkl/", pos: "adj", meaning: "節儉的/實惠的", example: "It's more economical to buy in bulk.", exampleCN: "大宗購買更划算。" },
  { word: "Economics", phonetic: "/ˌekəˈnɑːmɪks/", pos: "noun", meaning: "經濟學", example: "She is studying economics at the university.", exampleCN: "她在大學學習經濟學。" },
  { word: "Economist", phonetic: "/ɪˈkɑːnəmɪst/", pos: "noun", meaning: "經濟學家", example: "Most economists predict a slow recovery.", exampleCN: "大多數經濟學家預測恢復緩慢。" },
  { word: "Economy", phonetic: "/ɪˈkɑːnəmi/", pos: "noun", meaning: "經濟", example: "The global economy is starting to improve.", exampleCN: "全球經濟開始好轉。" },
  { word: "Edge", phonetic: "/edʒ/", pos: "noun", meaning: "邊緣/優勢", example: "His experience gives him an edge over other candidates.", exampleCN: "他的經驗使他比其他候選人更有優勢。" },
  { word: "Edit", phonetic: "/ˈedɪt/", pos: "verb", meaning: "編輯/剪輯", example: "You need to edit the report before submitting it.", exampleCN: "你在提交報告之前需要編輯一下。" },
  { word: "Edition", phonetic: "/ɪˈdɪʃn/", pos: "noun", meaning: "版本", example: "I have the latest edition of the dictionary.", exampleCN: "我有這本字典的最新版本。" },
  { word: "Editor", phonetic: "/ˈedɪtər/", pos: "noun", meaning: "編輯", example: "He works as an editor for a news agency.", exampleCN: "他在一家新聞機構擔任編輯。" },
  { word: "Editorial", phonetic: "/ˌedɪˈtɔːriəl/", pos: "adj/noun", meaning: "編輯的/社論", example: "The newspaper published a strong editorial today.", exampleCN: "這份報紙今天發表了一篇強有力的社論。" },
  { word: "Educate", phonetic: "/ˈedʒukeɪt/", pos: "verb", meaning: "教育", example: "The campaign aims to educate the public about health.", exampleCN: "這次活動旨在向大眾宣導健康知識。" },
  { word: "Education", phonetic: "/ˌedʒuˈkeɪʃn/", pos: "noun", meaning: "教育", example: "Education is key to a successful career.", exampleCN: "教育是事業成功的關鍵。" },
  { word: "Educational", phonetic: "/ˌedʒuˈkeɪʃənl/", pos: "adj", meaning: "教育的", example: "The program has great educational value.", exampleCN: "這個計畫具有很大的教育價值。" },
  { word: "Effect", phonetic: "/ɪˈfekt/", pos: "noun", meaning: "影響/效果", example: "The new law will have a major effect on businesses.", exampleCN: "新法律將對企業產生重大影響。" },
  { word: "Effective", phonetic: "/ɪˈfektɪv/", pos: "adj", meaning: "有效的", example: "The treatment proved to be very effective.", exampleCN: "該療法證明非常有效。" },
  { word: "Efficiency", phonetic: "/ɪˈfɪʃnsi/", pos: "noun", meaning: "效率", example: "We need to improve the efficiency of our production line.", exampleCN: "我們需要提高生產線的效率。" },
  { word: "Efficient", phonetic: "/ɪˈfɪʃnt/", pos: "adj", meaning: "有效率的", example: "He is an efficient worker who gets things done quickly.", exampleCN: "他是一位辦事利索、效率很高的員工。" },
  { word: "Effort", phonetic: "/ˈefərt/", pos: "noun", meaning: "努力", example: "They made every effort to satisfy the customer.", exampleCN: "他們竭盡全力滿足客戶。" },
  { word: "Elaborate", phonetic: "/ɪˈlæbərət/", pos: "adj/verb", meaning: "詳盡的/闡述", example: "Could you elaborate on your proposal?", exampleCN: "你能詳盡說明一下你的提議嗎？" },
  { word: "Elastic", phonetic: "/ɪˈlæstɪk/", pos: "adj/noun", meaning: "有彈性的/橡皮筋", example: "Demand for this product is very elastic.", exampleCN: "對該產品的需求非常有彈性。" },
  { word: "Elbow", phonetic: "/ˈelboʊ/", pos: "noun", meaning: "肘部", example: "He injured his elbow during the tennis match.", exampleCN: "他在網球比賽中傷到了手肘。" },
  { word: "Elder", phonetic: "/ˈeldər/", pos: "adj/noun", meaning: "年長的/長輩", example: "He respects the advice of his elders.", exampleCN: "他尊重長輩的建議。" },
  { word: "Elderly", phonetic: "/ˈeldərli/", pos: "adj", meaning: "年老的", example: "We should help the elderly cross the street.", exampleCN: "我們應該幫助老人過馬路。" },
  { word: "Elect", phonetic: "/ɪˈlekt/", pos: "verb", meaning: "選舉", example: "They elected him as the new chairperson.", exampleCN: "他們選他為新主席。" },
  { word: "Election", phonetic: "/ɪˈlekʃn/", pos: "noun", meaning: "選舉", example: "The general election will be held next year.", exampleCN: "大選將於明年舉行。" },
  { word: "Electric", phonetic: "/ɪˈlektrɪk/", pos: "adj", meaning: "電的", example: "Electric vehicles are becoming more popular.", exampleCN: "電動汽車正變得越來越流行。" },
  { word: "Electrical", phonetic: "/ɪˈlektrɪkl/", pos: "adj", meaning: "與電有關的", example: "The building has an electrical fault.", exampleCN: "這棟大樓有電路故障。" },
  { word: "Electricity", phonetic: "/ɪˌlekˈtrɪsəti/", pos: "noun", meaning: "電力", example: "The storm cut off the electricity supply.", exampleCN: "暴風雨切斷了電力供應。" },
  { word: "Electron", phonetic: "/ɪˈlektrɑːn/", pos: "noun", meaning: "電子", example: "An atom consists of a nucleus and electrons.", exampleCN: "原子由原子核和電子組成。" },
  { word: "Electronic", phonetic: "/ɪˌlekˈtrɑːnɪk/", pos: "adj", meaning: "電子的", example: "You can send the payment through electronic transfer.", exampleCN: "你可以通過電子轉帳支付。" },
  { word: "Elegant", phonetic: "/ˈelɪɡənt/", pos: "adj", meaning: "優雅的", example: "She was wearing an elegant silk dress.", exampleCN: "她穿著一件優雅的絲綢連衣裙。" },
  { word: "Element", phonetic: "/ˈelɪmənt/", pos: "noun", meaning: "元素/要素", example: "Customer service is a key element of our success.", exampleCN: "客戶服務是我們成功的關鍵要素。" },
  { word: "Elementary", phonetic: "/ˌelɪˈmentri/", pos: "adj", meaning: "初級的/基本的", example: "He is taking an elementary English course.", exampleCN: "他正在上初級英語課程。" },
  { word: "Elevate", phonetic: "/ˈelɪveɪt/", pos: "verb", meaning: "抬高/晉升", example: "The platform was elevated to provide a better view.", exampleCN: "平台被加高了，以便提供更好的視野。" },
  { word: "Elevation", phonetic: "/ˌelɪˈveɪʃn/", pos: "noun", meaning: "高度/提升", example: "The city is at an elevation of 2000 meters.", exampleCN: "這座城市海拔 2000 米。" },
  { word: "Elevator", phonetic: "/ˈelɪveɪtər/", pos: "noun", meaning: "電梯", example: "Take the elevator to the fifth floor.", exampleCN: "乘電梯到五樓。" },
  { word: "Eligible", phonetic: "/ˈelɪdʒəbl/", pos: "adj", meaning: "有資格的", example: "Only full-time employees are eligible for the bonus.", exampleCN: "只有全職雇員才有資格獲得獎金。" },
  { word: "Eliminate", phonetic: "/ɪˈlɪmɪneɪt/", pos: "verb", meaning: "消除/排除", example: "We need to eliminate waste in the process.", exampleCN: "我們需要消除過程中的浪費。" },
  { word: "Elite", phonetic: "/eɪˈliːt/", pos: "noun/adj", meaning: "菁英", example: "The school is for the academic elite.", exampleCN: "這所學校是為學術精英開設的。" },
  { word: "Eloquent", phonetic: "/ˈeləkwənt/", pos: "adj", meaning: "雄辯的/口才好的", example: "He made an eloquent speech at the wedding.", exampleCN: "他在婚禮上發表了口才流利的演說。" },
  { word: "Embark", phonetic: "/ɪmˈbɑːrk/", pos: "verb", meaning: "開始/登機", example: "The company is about to embark on a new project.", exampleCN: "公司即將開始一個新項目。" },
  { word: "Embarrass", phonetic: "/ɪmˈbærəs/", pos: "verb", meaning: "使尷尬", example: "I didn't mean to embarrass you.", exampleCN: "我不是故意要讓你尷尬的。" },
  { word: "Embassy", phonetic: "/ˈembəsi/", pos: "noun", meaning: "大使館", example: "You need to go to the embassy for a visa.", exampleCN: "你需要去大使館辦理簽證。" },
  { word: "Embody", phonetic: "/ɪmˈbɑːdi/", pos: "verb", meaning: "體現/包含", example: "The new building embodies the company's values.", exampleCN: "這棟新建築體現了公司的價值觀。" },
  { word: "Embrace", phonetic: "/ɪmˈbreɪs/", pos: "verb", meaning: "擁抱/接受", example: "We should embrace new technology.", exampleCN: "我們應該接受新技術。" },
  { word: "Emerge", phonetic: "/ɪˈmɜːrdʒ/", pos: "verb", meaning: "浮現/出現", example: "New details have emerged about the accident.", exampleCN: "關於事故的新細節已經浮出水面。" },
  { word: "Emergence", phonetic: "/ɪˈmɜːrdʒəns/", pos: "noun", meaning: "出現/興起", example: "The emergence of social media has changed the world.", exampleCN: "社交媒體的興起改變了世界。" },
  { word: "Emergency", phonetic: "/ɪˈmɜːrdʒənsi/", pos: "noun", meaning: "緊急情況", example: "In case of emergency, call 911.", exampleCN: "如遇緊急情況，請撥打 911。" },
  { word: "Emphasize", phonetic: "/ˈemfəsaɪz/", pos: "verb", meaning: "強調", example: "The manager emphasized the importance of safety.", exampleCN: "經理強調了安全的重要性。" },
  { word: "Empire", phonetic: "/ˈempaɪər/", pos: "noun", meaning: "帝國", example: "He built a huge business empire over 30 years.", exampleCN: "他在 30 年間建立了一個龐大的商業帝國。" }
];

const App = () => {
  const [deck, setDeck] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [stats, setStats] = useState({ completed: 0, total: initialVocabulary.length });

  // 初始化資料：優先讀取瀏覽器紀錄，若無則載入全部單字
  useEffect(() => {
    const savedData = localStorage.getItem('toeic_learning_progress_v2');
    if (savedData) {
      try {
        const parsed = JSON.parse(savedData);
        // 如果 localStorage 的總數與 current initialVocabulary 不一致（表示資料庫有更新）
        // 則強制更新 deck
        if (parsed.stats.total !== initialVocabulary.length) {
          initializeDeck();
        } else {
          setDeck(parsed.deck || []);
          setCurrentIndex(parsed.currentIndex || 0);
          setStats(parsed.stats || { completed: 0, total: initialVocabulary.length });
        }
      } catch (e) {
        initializeDeck();
      }
    } else {
      initializeDeck();
    }
  }, []);

  const initializeDeck = () => {
    setDeck(initialVocabulary.map(item => ({ ...item })));
    setStats({ completed: 0, total: initialVocabulary.length });
    setCurrentIndex(0);
  };

  // 當進度改變時，自動存檔
  useEffect(() => {
    if (deck.length > 0 || (stats && stats.completed > 0)) {
      localStorage.setItem('toeic_learning_progress_v2', JSON.stringify({ deck, currentIndex, stats }));
    }
  }, [deck, currentIndex, stats]);

  // 真人語音功能
  const speak = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; 
      window.speechSynthesis.speak(utterance);
    }
  };

  // 處理學習程度選擇 (簡單、稍難、困難、極難)
  const handleLevelSelection = (level) => {
    const currentWord = deck[currentIndex];
    let newDeck = [...deck];
    
    // 從目前牌組移除當前單字
    newDeck.splice(currentIndex, 1);

    if (level === 'easy') {
      // 簡單：單字視為學會，不再出現
      setStats(prev => ({ ...prev, completed: prev.completed + 1 }));
    } else {
      // 根據難度決定該單字多少個之後再次出現
      let offset = 2; // 極難 (預設)
      if (level === 'harder') offset = 15; // 稍難
      if (level === 'hard') offset = 5;    // 困難
      
      const insertPos = Math.min(newDeck.length, currentIndex + offset);
      newDeck.splice(insertPos, 0, currentWord);
    }

    // 更新索引，如果到末尾則回到 0
    const nextIndex = (currentIndex >= newDeck.length) ? 0 : currentIndex;
    
    setDeck(newDeck);
    setCurrentIndex(nextIndex);
    setIsFlipped(false);
    setShowTranslation(false);

    if (newDeck.length > 0) {
      setTimeout(() => speak(newDeck[nextIndex].word), 400);
    }
  };

  const resetProgress = () => {
    if (window.confirm("確定要重置所有進度嗎？")) {
      localStorage.removeItem('toeic_learning_progress_v2');
      window.location.reload();
    }
  };

  if (deck.length === 0 && stats.completed === 0) return <div className="flex h-screen items-center justify-center font-sans text-slate-500 text-xl">載入 500 單字中...</div>;

  if (deck.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-[#f1f5f9] p-6 font-sans">
        <div className="bg-white p-10 rounded-[3rem] shadow-2xl text-center max-w-sm w-full border border-white">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <CheckCircle size={40} />
          </div>
          <h1 className="text-3xl font-black text-slate-800 mb-2">太強了！</h1>
          <p className="text-slate-500 mb-8 leading-relaxed">您已成功挑戰完畢所有 {stats.total} 個多益單字！</p>
          <button onClick={resetProgress} className="w-full bg-indigo-600 text-white py-5 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl active:scale-95">
            <RotateCcw size={20} /> 重新挑戰一輪
          </button>
        </div>
      </div>
    );
  }

  const currentWord = deck[currentIndex];

  return (
    <div className="min-h-screen bg-[#f1f5f9] flex flex-col items-center py-10 px-6 font-sans text-slate-900 overflow-x-hidden">
      
      {/* 頂部資訊欄 */}
      <div className="max-w-md w-full mb-8 flex justify-between items-center bg-white/60 backdrop-blur-xl p-5 rounded-[2rem] border border-white shadow-[0_10px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-2xl text-white shadow-lg shadow-indigo-200">
            <Brain size={22} />
          </div>
          <h1 className="text-xl font-black tracking-tight text-slate-800">TOEIC 500</h1>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Mastery</span>
          <span className="text-base font-black text-indigo-600">{stats.completed} / {stats.total}</span>
        </div>
      </div>

      {/* 學習卡片主體 */}
      <div className="relative w-full max-w-md h-[540px] perspective-2000">
        <div className={`relative w-full h-full transition-all duration-1000 transform-style-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* 正面：單字與發音 */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-[4rem] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.12)] flex flex-col items-center justify-center p-12 cursor-pointer border border-white hover:shadow-[0_45px_90px_-20px_rgba(79,70,229,0.2)] transition-all duration-500" onClick={() => setIsFlipped(true)}>
            <div className="flex-1 flex flex-col items-center justify-center w-full">
              <span className="bg-indigo-50 text-indigo-400 text-[11px] font-black px-5 py-1.5 rounded-full uppercase tracking-[0.25em] mb-10 shadow-sm border border-indigo-100/50">Vocabulary</span>
              <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tighter text-center leading-tight">{currentWord.word}</h2>
              <p className="text-2xl text-indigo-400/80 font-serif italic mb-14 tracking-wide">{currentWord.phonetic}</p>
              
              <button 
                onClick={(e) => { e.stopPropagation(); speak(currentWord.word); }}
                className="w-24 h-24 bg-gradient-to-br from-indigo-50 to-indigo-100 text-indigo-600 rounded-full flex items-center justify-center hover:from-indigo-600 hover:to-indigo-500 hover:text-white transition-all duration-300 shadow-[0_15px_30px_-10px_rgba(79,70,229,0.3)] active:scale-90 group/btn"
              >
                <Volume2 size={44} className="group-hover/btn:scale-110 transition-transform" />
              </button>
            </div>
            <div className="flex items-center gap-3 text-slate-300 animate-bounce mt-6">
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Tap to show detail</span>
            </div>
          </div>

          {/* 背面：解釋與例句 */}
          <div className="absolute inset-0 backface-hidden bg-white rounded-[4rem] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.12)] flex flex-col overflow-hidden rotate-y-180 border border-white">
            <div className="h-48 relative shrink-0">
              <img src={`https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600&h=300&sig=${currentWord.word}`} className="w-full h-full object-cover" alt="visual" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
              <button onClick={() => setIsFlipped(false)} className="absolute top-8 right-8 bg-white/95 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center shadow-2xl text-slate-600 hover:text-indigo-600 active:scale-90 z-10">
                <RotateCcw size={22} />
              </button>
              <div className="absolute bottom-6 left-8">
                <span className="text-[10px] font-black bg-white text-indigo-600 px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">{currentWord.pos}</span>
              </div>
            </div>
            
            <div className="flex-1 p-10 overflow-y-auto custom-scrollbar bg-white text-center">
              <h3 className="text-4xl font-black text-slate-900 mb-1 tracking-tight">{currentWord.word}</h3>
              <p className="text-2xl font-black text-indigo-600 mb-8 tracking-tight border-b border-indigo-50 pb-4">{currentWord.meaning}</p>
              
              <div className="bg-slate-50/80 rounded-[2.5rem] p-8 border border-slate-100 relative shadow-inner space-y-6">
                <p className="text-slate-700 leading-relaxed italic font-serif text-xl font-medium">"{currentWord.example}"</p>
                
                {showTranslation && (
                  <div className="p-5 bg-white rounded-3xl border border-indigo-50 shadow-sm animate-in fade-in slide-in-from-top-4 duration-500">
                    <p className="text-indigo-500 font-bold text-lg">→ {currentWord.exampleCN}</p>
                  </div>
                )}
                
                <div className="flex gap-4">
                  <button onClick={() => speak(currentWord.example)} className="flex-1 flex items-center justify-center gap-3 py-4 bg-white border border-slate-200 rounded-[1.5rem] text-[13px] font-black text-slate-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm active:scale-95 group/ex">
                    <Headphones size={18} className="group-hover/ex:scale-110 transition-transform" /> 朗讀
                  </button>
                  <button onClick={() => setShowTranslation(!showTranslation)} className="flex-1 flex items-center justify-center gap-3 py-4 bg-white border border-slate-200 rounded-[1.5rem] text-[13px] font-black text-slate-600 hover:bg-indigo-50 hover:border-indigo-200 hover:text-indigo-600 transition-all shadow-sm active:scale-95 group/tr">
                    <Languages size={18} /> {showTranslation ? "隱藏" : "翻譯"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 四個圓形難度選擇按鈕 (修正後的順序：簡單、稍難、困難、極難) */}
      <div className="max-w-md w-full mt-12 px-2 flex justify-between items-center gap-2">
        {[
          { key: 'easy', label: '簡單', color: 'bg-[#10b981]', shadow: 'shadow-emerald-200/50' },
          { key: 'harder', label: '稍難', color: 'bg-[#0ea5e9]', shadow: 'shadow-sky-200/50' },
          { key: 'hard', label: '困難', color: 'bg-[#f59e0b]', shadow: 'shadow-orange-200/50' },
          { key: 'extreme', label: '極難', color: 'bg-[#f43f5e]', shadow: 'shadow-rose-200/50' }
        ].map((btn) => (
          <button 
            key={btn.key} 
            onClick={() => handleLevelSelection(btn.key)} 
            className="flex flex-col items-center gap-3 group shrink-0"
          >
            <div className={`w-[72px] h-[72px] sm:w-20 sm:h-20 ${btn.color} rounded-full flex items-center justify-center text-white font-black text-lg shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)] ${btn.shadow} hover:scale-115 hover:-translate-y-3 active:scale-90 transition-all duration-300 relative overflow-hidden`}>
              <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              <span className="relative z-10 drop-shadow-md">{btn.label}</span>
            </div>
          </button>
        ))}
      </div>

      {/* 底部功能：重置進度 */}
      <button onClick={resetProgress} className="mt-12 text-slate-400 hover:text-indigo-600 text-xs font-black uppercase tracking-widest transition-colors flex items-center gap-2">
        <RotateCcw size={14} /> Reset Progress
      </button>

      <style>{`
        .perspective-2000 { perspective: 2000px; }
        .transform-style-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 10px; }
        body { background-color: #f1f5f9; }
      `}</style>
    </div>
  );
};

export default App;