const questionBank = [
  { id: 'survey', name: '서베이', topics: [
    ['park', '공원', `
묘사|자주 가는 공원|Describe a park you visit often. Where is it, what does it look like, and which part of the park do you like best?
일상|공원에서 보내는 시간|Walk me through a typical visit to the park. What do you do when you arrive, and how do you usually end the visit?
경험|공원에서 기억에 남는 날|Tell me about one visit to a park that you still remember. What happened, and what made that day stand out?
경험|공원에서 열린 행사|Think of a time you saw an event in a park. What was happening, who was there, and how did you take part?
문제 해결|공원 이용 중 생긴 문제|Describe a problem you ran into at a park. How did it affect your plans, and what did you do about it?
비교|어린이와 어른의 공원 활동|What do children typically do in public parks? Compare their activities with what adults usually do there.
비교|예전과 지금의 공원|How have the parks near your home changed since you were younger? Describe a change you have noticed and its effect on visitors.
의견|공원에서 개선할 점|What is one important problem facing public parks in your area? Explain who it affects and what could be done to address it.
묘사|서로 다른 두 공원|Describe two parks you know. How do their size, layout, or facilities affect the kinds of activities people do there?
경험|공원에 처음 데려간 사람|Tell me about a time you took someone to a park they had never visited. Where did you go together, and how did they react?
`],
    ['camping', '캠핑', `
묘사|즐겨 찾는 캠핑장|Describe a campground you know well. What is the setting like, where do people pitch their tents, and what facilities are available?
일상|캠핑 준비 과정|How do you get ready for a camping trip? Talk about how you choose a site, decide what to pack, and prepare for changes in the weather.
경험|처음 해본 캠핑|Tell me about your first camping trip. Who went with you, what did you do, and what surprised you about the experience?
경험|캠핑장에서 기억에 남는 밤|Describe an evening at a campsite that you still remember. What happened after sunset, and how did that experience make you feel?
문제 해결|캠핑 장비가 고장 난 경험|Tell me about a trip when a piece of camping equipment did not work. How did you find a workaround, and what did you do differently next time?
일상|캠핑장에서 보내는 하루|What is a typical day like when you go camping? Describe what you do from the time you wake up until you go to bed.
비교|예전과 지금의 캠핑|Compare how people went camping in the past with how they do it today. What differences have you noticed in equipment or comfort?
의견|붐비는 캠핑장 문제|What problems arise when campgrounds get crowded? Describe one concrete example and suggest a way to make the experience better for visitors.
묘사|산속 캠핑과 물가 캠핑|Compare camping in the mountains with camping by the water. Which setting would you pick for a weekend, and what would you do there?
경험|캠핑 음식 준비 경험|Tell me about a meal you cooked while camping. How did you prepare it, what happened, and how did it turn out?
`],
    ['movies', '영화', `
묘사|즐겨 보는 영화 장르|What kinds of movies do you enjoy? Describe the stories or characters you look for and give an example from a film you liked.
일상|영화를 보기 전후의 습관|Think about a typical trip to the movies. What do you usually do before the film starts, and what do you do afterward?
경험|최근 본 영화|Tell me about the most recent movie you watched. Where were you, what was the movie about, and what did you think of it?
경험|영화 관람 중 기억에 남는 일|Describe a time when something memorable happened while you were at a movie theater. What happened, and how did you respond?
문제 해결|영화 표를 잘못 예매한 경험|Tell me about a time a movie ticket or a theater booking did not go as planned. What was the problem, and how did you handle it?
묘사|자주 가는 영화관|Describe a movie theater you know. Where is it, what is it like inside, and what makes it a good place to watch a film?
비교|달라진 영화 취향|Compare the kinds of movies you enjoyed as a child with the ones you watch now. What led to that change?
의견|영화관이 겪는 변화|How has streaming affected local movie theaters? Discuss one challenge theaters face and what might bring audiences back.
비교|극장 관람과 집에서 보기|How does watching a movie at home compare with seeing it in a theater? What kinds of films are worth going out for, and why?
경험|기억에 남는 영화|Tell me about a film you kept thinking about after it ended. Describe a particular scene or idea and explain why it stayed with you.
`],
    ['concerts', '콘서트', `
묘사|좋아하는 라이브 공연|What kind of live music do you like to hear? Describe the artists or venues you enjoy and what makes those shows appealing.
일상|공연 관람 준비|Walk me through how you prepare to see a concert. How do you get a ticket, plan your trip, and decide when to arrive?
경험|처음 본 콘서트|Tell me about the first concert you remember attending. Who performed, whom did you go with, and what was the atmosphere like?
경험|잊기 어려운 콘서트 장면|Describe one moment at a live show that you can still picture clearly. What was happening around you, and why do you remember it?
문제 해결|공연 일정이 바뀐 경험|Tell me about a time when a concert date, venue, or starting time changed unexpectedly. What did you do after you found out?
묘사|공연장 안팎의 분위기|Describe a venue where you have seen live music. What is it like before the show, and how does the atmosphere change when the artist comes on?
비교|큰 공연장과 작은 공연장|Compare hearing music in a small club with hearing it in a large stadium. How does the setting change your experience?
의견|콘서트 티켓 구하기|What makes it hard for fans to obtain tickets to popular concerts? Give an example of the problem and suggest a practical solution.
비교|공연 영상과 현장 관람|How does watching a recording of a concert differ from being in the audience? What do you gain from each?
경험|함께 본 공연|Tell me about a concert you attended with another person. How did you choose the show, and what did the two of you talk about afterward?
`],
    ['beach', '해변', `
묘사|좋아하는 해변|Describe a beach you like. What does the coastline look like, what can people do there, and what sets it apart from other beaches?
일상|해변에서 보내는 하루|What do you usually do from the time you arrive at a beach to the time you leave? Describe your activities in the order you do them.
경험|처음 기억나는 해변 여행|Tell me about an early trip to the beach that you remember. How did you get there, and which part of the day do you recall most clearly?
경험|해변에서 만난 예상 밖의 일|Tell me about an unexpected event during a beach outing. What happened, what did you do, and how did it change the rest of your visit?
문제 해결|해변 나들이를 바꾼 날씨|Describe an occasion when the weather interfered with a day at the beach. What alternatives did you consider, and how did the day end?
일상|해변에 갈 때 챙기는 것|Explain how you get ready for a day by the sea. What do you bring, and which things have you learned to pack from experience?
비교|성수기와 비수기의 해변|Compare a busy beach in summer with the same place during the off-season. What changes in the activities, the atmosphere, and the facilities?
의견|해변의 쓰레기 문제|What can visitors and local authorities do to keep beaches clean? Explain one recurring problem and a realistic way to reduce it.
비교|해변과 수영장|Compare spending a day at the beach with swimming at a pool. How do the two outings differ in what you can do and how you prepare?
경험|해변에서 보낸 특별한 하루|Describe a memorable day at the beach with someone you know. What did you do together, and what would you do again if you returned?
`],
    ['television', 'TV', `
묘사|즐겨 보는 프로그램|Describe a TV program you enjoy. What is its format, who appears in it, and what keeps you watching?
일상|TV를 보는 습관|When and where do you usually watch TV? Describe a typical viewing session, including how you choose what to put on.
경험|최근 본 인상적인 에피소드|Tell me about a recent episode that made a strong impression on you. What happened, and why did you keep thinking about it?
경험|추천받은 프로그램|Tell me about a show that someone persuaded you to watch. What did you expect, and how did your reaction compare with theirs?
문제 해결|중요한 방송을 놓친 경험|Describe a time you missed a program you had planned to see. What caused you to miss it, and how did you catch up?
묘사|좋아하는 출연자|Describe someone you like watching on television. What kind of work do they do, and what qualities make them interesting to watch?
비교|예전과 지금의 시청 방식|How did you watch television when you were younger, and how do you watch it today? Explain what changed and why.
의견|추천 영상에 대한 생각|How do automatic recommendations influence what people watch? Discuss a benefit, a drawback, and how you personally use them.
비교|실시간 방송과 다시 보기|Compare watching a program as it airs with watching it later. Which do you choose for different kinds of programs?
질문하기|상대방의 TV 취향 묻기|I also watch television when I have time. Ask me three questions to find out what I like to watch and how I watch it.
`],
    ['volunteering', '자원봉사', `
묘사|해보고 싶은 봉사활동|Describe a volunteer activity you know about or would like to try. Who does it help, and what would volunteers do there?
일상|봉사하는 날의 일과|What might a typical shift look like for a volunteer in your community? Explain what happens from arrival to the end of the shift.
경험|처음 활동에 참여한 경험|Think of the first time you helped with a volunteer or community event. How did you get involved, and what did you learn?
경험|오래 기억에 남는 봉사 순간|Tell me about a time you helped someone through a community activity. What did you do, and why do you remember their response?
문제 해결|봉사 행사에서 생긴 문제|Describe a time you helped at an event where a plan changed or supplies ran out. How did the volunteers respond, and what did you do?
묘사|지역 봉사기관 소개|Describe an organization that helps your community. What service does it provide, and how could a new volunteer contribute?
비교|혼자 하는 봉사와 단체 봉사|Compare helping a neighbor on your own with joining a group volunteer activity. What can each approach accomplish?
의견|봉사 참여의 어려움|What stops people from volunteering regularly? Choose one barrier and explain how an organization could make it easier for people to join.
일상|활동 전 준비와 역할 나누기|Imagine you are helping at a community cleanup. Explain how you would prepare and how you would decide who does what.
경험|봉사로 달라진 생각|Tell me about an experience helping out that changed your view of a community issue. What did you notice that you had overlooked before?
`],
    ['pets', '반려동물', `
묘사|키우는 반려동물 소개|Describe a pet you have or know well. What does it look like, what is its personality like, and what makes it distinctive?
일상|반려동물 돌보는 루틴|What do you do on a regular day to take care of a pet? Explain how feeding, exercise, and time together fit into your routine.
경험|반려동물을 처음 만난 날|Tell me how you first met a pet. Where were you, what drew you to the animal, and what do you remember about bringing it home?
경험|반려동물과 겪은 기억에 남는 일|Describe an unexpected or funny moment with a pet. What was the animal doing, and how did you react?
문제 해결|반려동물을 돌보다 겪은 어려움|Tell me about a difficult situation you faced while taking care of a pet. How did you notice the problem, and what steps did you take?
묘사|반려동물을 위한 집 공간|Describe a place in your home set aside for an animal. What is in that space, and how does the pet use it?
비교|예전과 지금의 반려동물 문화|How has the way people care for pets changed over time in your area? Describe a difference you have seen or heard about.
의견|사람과 동물이 함께 쓰는 공간|What should communities consider when people share parks and sidewalks with pets? Explain a potential conflict and suggest a solution.
비교|직접 돌보기와 다른 사람에게 맡기기|Compare taking care of a pet yourself with asking someone else to help while you are away. What information is especially important to share?
경험|친구의 반려동물을 돌본 경험|Tell me about a time you looked after someone else's pet. What instructions did you receive, and what was different from what you expected?
`],
    ['soccer', '축구', `
묘사|축구를 하는 장소|Where do you usually play soccer? Describe the field, what surrounds it, and what you like about playing there.
일상|축구하기 전후의 루틴|Walk me through a normal day when you play soccer. How do you warm up, what happens during the game, and what do you do afterward?
경험|처음 축구를 한 날|Tell me about the first time you played soccer. Who were you with, and what details do you remember about the game?
경험|잊지 못할 축구 경기|Describe a soccer match you played in that you still remember well. What happened at a crucial moment, and how did your team respond?
문제 해결|경기 도중 생긴 문제|Tell me about a time something interrupted a game of soccer. Explain what happened and how the players decided what to do next.
묘사|함께 축구하는 사람들|Describe the people you usually play soccer with. How did you meet, and how do you organize games together?
비교|예전과 지금의 축구 습관|How is the way you play soccer today different from when you started? Compare where you play, who you play with, or what you focus on.
의견|동네 축구장 이용 문제|What problems can arise when many teams share a public soccer field? Describe one issue and suggest a fair way to deal with it.
비교|직접 뛰기와 경기 보기|Compare playing soccer with watching a match as a fan. What do you notice or experience in each situation?
경험|새 팀에 처음 합류한 경험|Tell me about a time you played soccer with people you did not know well. How did you find your place on the team, and how did the game go?
`],
    ['jogging', '조깅', `
묘사|평소 달리는 코스|Describe a route you like to jog along. Where does it begin and end, and what do you pass along the way?
일상|조깅 루틴|What do you do before, during, and after a typical jog? Include how you decide on the time, distance, or pace.
경험|조깅을 시작한 계기|Think back to when you first began jogging. What made you try it, and how did you feel on one of your first runs?
경험|기억에 남는 달리기|Tell me about a run that turned out differently from what you expected. What happened, and what made the experience memorable?
문제 해결|달리던 중 코스가 막힌 경험|Describe a time you had to change your jogging route. Why could you not follow your usual route, and what did you do instead?
묘사|아침과 저녁의 조깅 코스|Describe what it is like to jog early in the morning and in the evening. How do the people, lighting, or noise affect your choice?
비교|바뀐 조깅 습관|Compare the way you jog now with the way you did when you first started. Which change made the biggest difference for you?
의견|안전한 조깅 환경|What could a neighborhood do to make running safer or more comfortable? Explain a problem runners face and a realistic way to improve it.
비교|혼자 조깅과 함께 조깅|Compare jogging alone with running alongside someone else. How do those situations influence your pace and motivation?
경험|친구와 함께 원래 계획을 바꾼 날|Tell me about a time a planned run with a friend did not happen as expected. How did you communicate, and what did you end up doing?
`],
    ['domestic-travel', '국내여행', `
묘사|추천하는 국내 여행지|Which place in your country would you recommend to someone visiting for the first time? Describe what it looks like and what they could do there.
일상|국내여행 전 준비|Describe what you do before taking a trip within your country. How do you decide where to stay, how to get there, and what to pack?
경험|첫 국내여행|Tell me about the first trip you remember taking within your country. Who went with you, and what did you see or do that you still remember?
경험|국내여행에서 기억에 남는 일|Describe a memorable experience from a trip in your country. Tell the story in order and explain why that experience stayed with you.
문제 해결|국내여행 일정이 틀어진 경험|Tell me about a time a trip within your country went off schedule. What caused the change, and what helped you deal with it?
묘사|국내 여행지의 음식과 분위기|Describe a place you visited in your country where the food stood out. What did you try, and how did the setting add to the experience?
비교|국내여행 방식의 변화|How do the trips you take now differ from the ones you took when you were younger? Compare the planning process or the places you choose.
의견|인기 여행지의 혼잡|What challenges do popular destinations in your country face when many visitors arrive at once? Explain one issue and suggest a response.
비교|도시여행과 자연여행|Compare a city break with a trip to a rural or natural area. What can you do in each, and which would you choose for a short holiday?
경험|다시 가본 국내 여행지|Tell me about a place in your country you returned to after some time. What was familiar, what had changed, and how did you feel about it?
`],
    ['international-travel', '해외여행', `
묘사|다녀온 해외 여행지|Describe a place you have visited abroad. What did the streets or scenery look like, and what would you tell someone who has never been there?
일상|출국 전 준비|Walk me through how you prepare for an overseas trip. How do you plan transport, put together your documents, and decide what to pack?
경험|첫 해외여행|Tell me about your first trip abroad. Where did you go, who were you with, and what surprised you when you arrived?
경험|잊지 못할 해외여행 경험|Describe one overseas travel experience that still stands out to you. What happened, how did you react, and why has it stayed with you?
문제 해결|해외여행 중 난처했던 상황|Tell me about a problem you had in another country. What went wrong, how did you get help or find a solution, and how did the story end?
묘사|현지에서 경험한 문화|Describe a custom, food, or daily routine that you noticed abroad. What did you find interesting, and how did you learn more about it?
비교|예전과 지금의 해외여행|How has traveling abroad changed since your earliest experience? Compare the way people plan a trip or find their way around now and then.
의견|관광객과 현지 주민의 갈등|What can happen when a neighborhood abroad receives too many tourists? Describe a challenge and one way visitors could reduce the impact.
비교|자유여행과 패키지여행|Compare planning an international trip yourself with joining an organized tour. Which works better for different kinds of travelers?
경험|해외에서 의사소통한 경험|Tell me about a time you needed to communicate in an unfamiliar language while traveling. How did you make yourself understood, and what happened?
`],
    ['work-background', '직장·업무', `
묘사|직장 및 업무 소개|Tell me about your job. What kind of company do you work for, and what are your main responsibilities?
일상|평소 업무 일과|Walk me through a typical day at work. What do you usually do from the moment you arrive until you leave?
경험|첫 직장 경험|Tell me about your first day at work. What was it like, and how did you feel?
문제 해결|직장에서 겪은 문제|Describe a challenging situation you faced at work. What caused the problem, and how did you resolve it?
비교|업무 환경의 변화|How has your work environment changed since you first started working? Give specific examples.
의견|직장 생활의 사회적 이슈|What are some major challenges employees face in your country these days? How do you think companies should address them?
`],
    ['education-background', '학업·직무교육', `
경험|과거 학교생활|Tell me about a memorable experience you had when you were a student.
비교|과거와 현재의 학습 방식|How has the way people study changed since you were in school?
경험|직무교육 및 새로운 기술|Tell me about a time when you had to learn a new skill for your job. What was challenging about it?
`],
    ['home-background', '집·거주', `
묘사|현재 집 묘사|Describe the home you currently live in. What does it look like, and what is your favorite part of the house?
일상|가족과의 생활|Who do you live with, and what do you usually enjoy doing together at home?
비교|과거 집과 현재 집 비교|Compare the home you lived in when you were younger with your current home. What are the biggest differences?
경험|이사 경험|Tell me about a memorable experience you had when moving to a new home. What happened, and how did you deal with it?
문제 해결|집에서 발생한 문제|Describe a problem you experienced at home, such as a broken appliance or a plumbing issue. How did you handle it?
비교|주거 환경의 변화|How have people's housing preferences changed in your country over the years? What factors do people consider when choosing a home today?
`],
  ] },
  { id: 'unexpected', name: '돌발', topics: [
    ['weather', '날씨', `
묘사|요즘 날씨|What is the weather like where you live these days? Describe what you see when you go outside and how long this weather usually lasts.
일상|날씨에 맞춘 하루 계획|How does the weather influence your daily plans? Give examples of what you do differently on clear days and on rainy days.
경험|예보가 빗나간 날|Tell me about a day when the weather was different from the forecast. What had you planned, and what did you end up doing?
경험|기억에 남는 폭우나 한파|Describe a day when you experienced unusually heavy rain, heat, or cold. What happened while you were out, and how did it affect you?
문제 해결|날씨 때문에 이동이 어려웠던 때|Tell me about a time when bad weather made it hard for you to get somewhere. What did you try, and how did you reach your destination?
묘사|우리나라의 날씨 특징|Describe the weather in your country throughout the year. Which seasons are easiest to distinguish, and how do people prepare for them?
비교|예전과 지금의 날씨|Compare the weather you remember from childhood with the weather you experience today. Give an example of a difference you have noticed.
의견|이상 기후에 대한 지역 대응|What should a city do when it faces more frequent heat waves or heavy rain? Choose one measure and explain how it would help residents.
비교|두 지역의 날씨|Compare the weather in two places you know. How does the difference affect the way people dress or spend time outside?
일상|날씨에 맞춰 입는 옷|How do you decide what to wear on a day when conditions might change? Describe how you check the weather and what items you bring.
`],
    ['family', '가족과 생활', `
묘사|함께 사는 가족 소개|Describe the people in your household. What are they like, and how does a visitor usually see those personalities at home?
일상|가족이 나누는 역할|What responsibilities do members of your household take on? Describe who usually does what and how you share the work.
경험|가족과 보내는 기억에 남는 날|Tell me about a day you spent with your family that turned out particularly well. What did you do, and why was it special?
경험|가족끼리 의견이 달랐던 일|Think of a time when your family disagreed about a decision. What did people want, and what did you decide in the end?
문제 해결|맡은 가족 역할을 하기 어려웠던 때|Describe a time you could not carry out a normal responsibility at home. How did you explain the situation, and how did the family respond?
일상|떨어져 있는 가족과 연락|How do you stay in touch with family members who live elsewhere? Describe when you contact them and how you keep up with one another.
비교|가족이 시간을 보내는 방식의 변화|How does your family spend time together now compared with when you were younger? Describe an activity that has changed.
의견|일이 바쁠 때 가족 시간 만들기|What can a family do to spend time together when everyone has a different schedule? Describe one idea and why it might work.
비교|세대별 가족 관계|Compare how younger and older members of your family communicate. What habits differ, and what do they have in common?
경험|가족에게 도움을 받은 경험|Tell me about a time your family helped you through a difficult day. What did they do that made a difference?
`],
    ['transportation', '교통', `
묘사|주로 이용하는 교통수단|Describe the form of transportation you use most often. What is it like to use, and where does it take you?
일상|평소 이동 과정|Walk me through your regular trip to work, school, or another familiar place. How long does each part take?
경험|기억에 남는 이동|Tell me about one trip across town that you remember clearly. What happened on the way, and why did it stand out?
경험|새로운 노선을 처음 이용한 날|Describe the first time you tried an unfamiliar bus or train route. How did you work out where to go, and did it go as planned?
문제 해결|열차나 버스를 놓친 경험|Tell me about a time you missed a bus or train that you needed to catch. What alternatives did you consider, and which one did you choose?
일상|멀리 이동할 때 교통수단 고르기|What factors influence how you travel a long distance? Explain how you weigh the cost, travel time, and convenience for one real trip.
비교|교통 환경의 변화|How has getting around your area changed over the years? Compare one part of the old system with what you use today.
의견|출퇴근 교통 혼잡|What could make rush-hour travel less stressful in your city? Talk about a problem commuters face and a realistic improvement.
비교|자동차와 대중교통|Compare driving with taking public transportation on a busy weekday. When would you choose each one?
경험|누군가에게 길을 알려준 일|Tell me about a time someone needed help getting somewhere. How did you explain the route, and what happened afterward?
`],
    ['health', '건강관리', `
묘사|나에게 맞는 건강 습관|Describe one habit that helps you feel healthy. Explain what the habit involves and how it fits your day.
일상|평소 식사와 운동|How do you organize eating and exercise during the week? Describe a typical day and what you do when your schedule gets crowded.
경험|건강 습관을 바꾼 이유|Tell me about a time you decided to change something about your health routine. What prompted it, and how did you get started?
경험|수면 패턴에 변화가 생긴 일|Describe a period when your usual sleep routine changed. How did it affect your days, and what helped you adjust?
문제 해결|바쁠 때 건강을 챙긴 경험|Tell me how you handled a demanding week when it was difficult to take care of yourself. What small changes helped?
일상|스트레스 해소 방법|What do you usually do when you feel stressed? Explain when you use those strategies and how you can tell whether they are working.
비교|예전과 지금의 건강관리|How do people in your area take care of their health today compared with the past? Give an example of a change you have noticed.
의견|건강한 생활을 돕는 시설|What can a local government do to help residents develop healthy routines? Give one example and explain who would benefit.
비교|야외 활동과 실내 운동|Compare exercising outdoors with being active indoors. How do the weather, accessibility, and your preferences affect your choice?
경험|함께 건강 목표를 세운 일|Think of a time you and someone else worked toward a health or fitness goal. What did you agree to do, and what kept you going?
`],
    ['hotels', '숙박과 호텔', `
묘사|기억하는 호텔 객실|Describe a hotel room you stayed in. What was the layout like, and which details made an impression on you?
일상|숙소를 고르고 체크인하기|Explain what you do from choosing a hotel to checking in. What information do you look up, and what happens at the front desk?
경험|처음 혼자 묵은 숙소|Tell me about the first time you stayed somewhere away from home on your own. What did you expect, and what was the experience like?
경험|호텔에서 받은 인상적인 서비스|Think of a time hotel staff did something that you remember. What did they do, and how did it change your stay?
문제 해결|호텔 방에 문제가 생겼던 때|Describe a problem with a hotel room or its facilities. How did you explain it to the staff, and what solution did you reach?
묘사|숙박할 때 이용하는 시설|What facilities matter to you at a hotel? Describe two of them and how you use them during a trip.
비교|예약 방식의 변화|How has finding and booking a hotel changed over time? Explain one way today’s process is easier or more difficult.
의견|온라인 숙소 후기를 믿는 기준|What should travelers pay attention to when reading hotel reviews? Explain how you decide which comments are most informative.
비교|호텔과 게스트하우스|Compare staying in a hotel with staying in a guesthouse or rental home. When would you choose each?
경험|예정보다 늦게 체크인한 일|Tell me about a trip when you arrived at your accommodation later than expected. What did you do to keep the booking, and what happened?
`],
    ['banking', '은행과 금융서비스', `
묘사|자주 이용하는 금융서비스|Describe a banking service you use often. What do you use it for, and what makes it convenient?
일상|은행에 방문하는 날|What do you normally do when you visit a bank branch? Describe how you prepare and the steps you take once you get there.
경험|처음 계좌를 만든 경험|Tell me about the first time you opened or managed a bank account. What did you need to bring or learn?
경험|처음 써 본 모바일 기능|Tell me about a time you tried a new banking feature on your phone. What were you trying to do, and how easy was it?
문제 해결|은행 업무 중 발생한 착오|Describe a time when a payment or bank transaction did not go through as expected. How did you find out what happened and get help?
일상|ATM을 사용하는 상황|Describe when you use an ATM. How do you find a machine, check what you need, and make sure you have finished the transaction?
비교|예전과 지금의 은행 업무|Compare the way people handled routine banking in the past with the way they do it today. What still works better in person?
의견|누구나 쓰기 쉬운 은행|How could financial services be made easier to use for people who struggle with technology? Describe one obstacle and propose an improvement.
비교|온라인과 지점 서비스|Compare doing a routine task online with visiting a branch. Which kinds of requests make you prefer one option over the other?
경험|직원에게 도움을 받은 경험|Tell me about a time a bank employee helped you understand a process. What was confusing, and how did the explanation help?
`],
    ['friends', '친구와 인간관계', `
묘사|가까운 친구 소개|Describe a close friend. What is their personality like, and what would a new acquaintance notice about them?
일상|친구와 보내는 평소 시간|What do you usually do when you meet your friends? Describe a typical get-together from making plans to saying goodbye.
경험|친구를 처음 만난 날|Tell me how you met a friend you are still close to. What was your first impression, and how did you become friends?
경험|친구와 기억에 남는 하루|Describe a day with a friend that you still talk about. Explain what happened in the order you remember it.
문제 해결|친구와 생긴 오해|Tell me about a misunderstanding you had with a friend. How did you find out what went wrong, and how did you clear it up?
일상|멀리 사는 친구와 연락하기|How do you stay in touch with friends who no longer live nearby? Describe a routine or tool that has helped you maintain the friendship.
비교|예전과 지금의 친구 관계|Compare the way you made friends in school with the way you make them now. What is different about the time you spend together?
의견|친구 관계에서 중요한 태도|What qualities help a friendship last through changes in life? Choose one quality and use a specific example to explain it.
비교|대면 만남과 온라인 연락|Compare talking with a friend face to face with keeping in touch online. Which situations work better for each?
경험|새로운 모임에 합류한 경험|Describe an occasion when you began spending time with a new group of people. How did they include you, and how did you get to know them?
`],
    ['phone', '전화와 음성통화', `
묘사|자주 전화하는 사람|Who do you speak with on the phone regularly? Describe what you tend to talk about and why calls work well for you.
일상|중요한 전화 전 준비|How do you prepare to make an important call? Explain how you collect information and organize what you want to say.
경험|기억에 남는 전화|Describe a phone call that brought you unexpected news. Where were you and what did you do after the call?
경험|전화로 도움을 구한 일|Tell me about a time you had to call someone for help. What made a call necessary, and what happened once you reached them?
문제 해결|통화 중 오해를 바로잡은 일|Talk about a misunderstanding that started during a call. How did you realize you had different information, and what did you do?
일상|업무 전화 응대|Describe how you handle a typical work-related call. How do you identify what the caller needs and make sure you understand one another?
비교|달라진 통화 습관|Compare the calls you make now with the ones you made several years ago. What technology or routine changed your habits?
의견|전화 상담의 접근성|How could a company improve its phone support for people who find automated menus difficult? Give an example of a change you would make.
비교|문자와 전화 선택|When is a phone call more useful than a text message? Compare how the two methods work when plans change at the last minute.
경험|연결이 끊긴 통화|Describe a call that was interrupted at an important moment. How did you reconnect or get the message across in another way?
`],
    ['seasons', '계절과 생활', `
묘사|좋아하는 계절|Describe your favorite season where you live. What does it look or feel like, and what do you most enjoy doing then?
일상|계절에 따라 바꾸는 일과|How does the change from one season to another affect your daily routine? Describe what you change at home and outside.
경험|특정 계절이 떠오르는 기억|Tell me about an event you associate with a particular season. What was happening around you, and what makes the season important to the story?
경험|계절 음식을 처음 맛본 일|Describe a time you tried a dish that is popular at a certain time of year. Who introduced it to you, and what did you think?
문제 해결|계절을 고려하지 않아 생긴 문제|Tell me about a time you were unprepared for seasonal conditions. What problems did you encounter, and how did you adjust?
일상|계절을 바꿔 떠나는 여행|How do you choose when to visit a destination at a certain time of year? Explain how your planned activities influence your choice.
비교|어릴 때와 지금의 계절감|How do the seasons feel different now from when you were younger? Explain whether your routine or your surroundings changed the experience.
의견|야외 행사에 좋은 시기|What season is best for public events in your area? Explain the advantages and what organizers should prepare for.
비교|여름과 겨울의 일상|Compare the way you spend a free day in summer with the way you spend one in winter. What activities change and which stay the same?
묘사|계절 변화가 눈에 띄는 장소|Describe a place where the changing seasons are especially noticeable. How does the place look at two different times of year?
`],
    ['medical-appointments', '병원과 진료 경험', `
묘사|동네 의원의 모습|Describe a clinic you are familiar with. What do patients see when they enter, and where do they go before seeing someone?
일상|병원 진료를 예약하는 과정|Walk me through how you arrange a routine medical appointment. How do you choose a time and confirm the information you need?
경험|처음 혼자 병원에 간 날|Tell me about a visit to a clinic you made on your own for the first time. What were you unsure about, and how did it go?
경험|병원에서 기억나는 일|Describe a visit to a doctor that you remember well. Focus on the experience of getting there, communicating, and leaving.
문제 해결|예약이 꼬였던 경험|Tell me about a time a medical appointment had to be changed. What caused the change, who did you contact, and what happened next?
일상|진료 전 준비하는 정보|What do you bring or write down before a visit to a doctor? Explain what helps you make the most of the appointment.
비교|예전과 지금의 진료 접수|Compare how patients checked in at clinics when you were younger with how they do so now. Which change do you find most useful?
의견|진료 대기시간 개선|What could clinics do to reduce the difficulty of waiting for an appointment? Describe a practical idea that would help patients.
비교|예약 진료와 당일 방문|Compare a scheduled visit with going to a clinic without an appointment. Explain which situations suit each approach.
경험|다른 사람과 병원에 동행한 경험|Tell me about a time you went to a medical appointment with someone else. What help did they need, and what did you do?
`],
    ['food', '음식과 식문화', `
묘사|우리나라의 대표 음식|Describe a dish people often associate with your country. What goes into it, how is it served, and when do people eat it?
일상|평소 식사 방식|How do you usually organize meals on a workday? Explain where you get your food and whom you normally eat with.
경험|처음 먹어 본 지역 음식|Tell me about the first time you tried a dish from another region. What made you try it, and what surprised you?
경험|음식이 기억에 남는 모임|Tell me about a gathering where the food stood out. What was served, and how did sharing the meal affect the occasion?
문제 해결|재료가 부족했던 경험|Describe a time you were making a meal and could not find a key ingredient. What did you substitute, and how did the dish turn out?
묘사|가족의 특별한 음식|Describe a dish your family makes on unusual or special days. How is it prepared, and what memories do you associate with it?
비교|달라진 식사 문화|Compare the eating habits you remember from childhood with those you notice today. What changed in the way people cook or eat together?
의견|지역 음식 전통이 사라지는 문제|What might happen when younger people stop making traditional dishes? Suggest one way to keep a cooking tradition relevant.
비교|집밥과 배달 음식|Compare cooking for yourself with ordering a meal for delivery. Explain a situation where each choice works well.
경험|다른 사람에게 음식을 소개한 일|Tell me about a time you introduced a local dish to someone else. What did you explain, and what was their reaction?
`],
    ['festivals', '지역 행사와 축제', `
묘사|지역에서 열리는 행사|Describe a festival in your area. Where and when does it take place, and what happens there?
일상|행사 가기 전 준비|How do you prepare to spend a day at a festival? Explain how you find out what is happening and decide which activities to attend.
경험|처음 가본 축제|Tell me about the first time you attended a particular festival. What caught your attention first, and what did you enjoy most?
경험|축제에서 우연히 본 공연|Describe a performance you discovered by chance at an event. How did you find it, and what made it worth stopping for?
문제 해결|축제 현장에서 겪은 불편|Talk about a time a festival was more crowded or confusing than you expected. What did you do so you could still enjoy it?
묘사|축제장의 소리와 분위기|Describe what a visitor would see, hear, and smell as they walk through a festival you know.
비교|달라진 지역 축제|How has a local festival changed over the years? Compare the activities or the audience today with what you remember.
의견|지역 주민과 관광객을 위한 축제|What could organizers do to keep a popular festival enjoyable for residents and visitors? Suggest a change and explain who it would help.
비교|동네 행사와 대형 행사|Compare attending a small community event with going to a large festival. Which parts of the experience do you notice most?
경험|행사 준비를 도운 경험|Tell me about an occasion when you helped organize or set up an event. What was your role, and what did you learn?
`],
    ['technology', '기술과 디지털 기기', `
묘사|매일 쓰는 기기|Describe a digital device you use almost every day. What do you do with it, and which features do you rely on most?
일상|공부나 일에 쓰는 기술|What technology do you use to organize your work or study? Walk me through a task from beginning to end.
경험|새로운 기기를 배운 경험|Tell me about a device you did not know how to use at first. What did you try, and when did it start to feel familiar?
경험|기술이 도움을 준 순간|Describe a time when a tool or app helped you accomplish something difficult. What were you trying to do, and exactly how did it help?
문제 해결|기기가 작동하지 않았던 때|Tell me about a time a device failed when you needed it. What did you do first, and how did you get the task done?
묘사|내가 기대하는 미래 기술|Describe a type of technology you would like to have in the future. What would it do, and what problem would it address?
비교|과거와 현재의 휴대전화|Compare the mobile phones people used years ago with the phones they use now. Which change has affected daily life the most?
의견|디지털 기기 사용의 어려움|What problems do people face when services require newer devices? Describe one issue and suggest a practical response.
비교|아날로그 도구와 디지털 도구|Compare taking notes on paper with taking them on a device. Explain when you prefer each method and why.
경험|다른 사람에게 기기 사용을 알려준 일|Tell me about a time you taught someone to use an unfamiliar feature. Which steps were difficult, and how did you explain them?
`],
    ['chores', '집안일', `
묘사|내가 맡는 집안일|Describe the household tasks you are responsible for. Which takes the most time, and which do you find easiest?
일상|집을 정리하는 순서|Explain what you do when you set aside time to clean your home. Where do you start, and how do you know when you are done?
경험|집안일을 처음 책임진 경험|Think back to when you first became responsible for a chore. How did you learn to do it, and what mistakes did you make?
경험|예상보다 오래 걸린 집안일|Tell me about a household task that turned into a bigger job than you planned. What made it difficult, and how did it end?
문제 해결|집안일 중 장비가 고장 난 때|Describe a time a household device stopped working during a chore. What was your immediate solution, and what happened to the device later?
일상|가족과 집안일을 나누는 방법|How do people in your household decide who does what? Describe the routine and what you do when someone is unavailable.
비교|예전과 지금의 집안일|Compare doing chores today with doing them when you were younger. Which jobs are easier now, and what has made them easier?
의견|공평한 집안일 분담|What makes it difficult to divide household responsibilities fairly? Describe one arrangement that could help people who live together.
비교|직접 처리하기와 서비스 이용|Compare doing an occasional difficult chore yourself with paying for help. How do you decide which is worth doing?
경험|집 정리 방식을 바꾼 경험|Tell me about a change you made to how you organize a room or a storage area. What motivated the change, and how did it work?
`],
    ['internet', '인터넷과 정보검색', `
묘사|평소 자주 보는 웹사이트|Describe a website you return to frequently. What can you do there, and what makes it worth coming back to?
일상|필요한 정보를 찾는 과정|How do you search for information about an unfamiliar subject? Walk me through one example, from your first query to checking the result.
경험|인터넷에서 얻은 예상 밖의 도움|Tell me about a time you found a useful idea or solution online by chance. What led you to it, and what did you do with it?
경험|온라인에서 새로운 취미를 배운 일|Describe an online resource that helped you learn a hobby or skill. How did you practice what you found there?
문제 해결|인터넷 연결이 끊긴 경험|Tell me about a time your connection failed during an important task. How did you finish the task or get your connection back?
일상|온라인에서 제품 비교하기|What do you check when you are considering buying something online? Explain how you narrow down the options and judge reviews.
비교|인터넷 이전과 지금의 정보 접근|Compare how people used to get answers to everyday questions with how they do it now. What is easier today, and what is still difficult?
의견|인터넷 보안 문제|Discuss one online security issue that affects ordinary users. Explain how it changes people’s behavior and what a service could do to help.
비교|세대별 인터넷 사용|How do people in two age groups use the internet differently? Give concrete examples from people or situations you know.
경험|잘못된 온라인 정보를 바로잡은 일|Describe a time you discovered that information you found online was wrong. How did you check it, and what did you do next?
`],
    ['appointments', '약속과 일정관리', `
묘사|평소 자주 잡는 약속|What kinds of appointments or plans do you make most often? Describe whom you meet and what the meetings usually involve.
일상|친구와 약속을 잡는 과정|How do you agree on a place and time when making plans with friends? Explain what you do if several people have to agree.
경험|최근 기억에 남는 약속|Tell me about an appointment or meeting you had in the last month. How did it come about, and what happened when you met?
경험|약속에 늦었던 일|Describe a time you arrived late to meet someone. How did you let them know, and what happened when you finally reached them?
문제 해결|약속을 갑자기 취소한 경험|Tell me about a time you canceled a plan shortly before it was due to happen. Why did you cancel, and what did you suggest instead?
일상|일정을 관리하는 방법|How do you keep track of plans and appointments during a busy week? Give a specific example of how your system works.
비교|약속 잡는 방식의 변화|Compare how people arranged to meet in the past with how they arrange meetings today. Which parts have become easier?
의견|약속 변경의 예의|What should someone do when they have to change an important plan at short notice? Explain what information the other people need.
비교|미리 잡은 약속과 즉흥적인 만남|Compare planning a meeting well in advance with deciding on the same day. When does each work well?
경험|여러 사람의 일정을 맞춘 경험|Tell me about a time you found a time that worked for a group. Which conflicts did you have to solve, and what arrangement worked?
`],
    ['restaurants', '외식과 식당', `
묘사|자주 가는 식당|Describe a restaurant you know well. What does it look like, what is the food like, and what brings you back?
일상|식당을 고르고 주문하는 과정|Explain what you typically do when you go out to eat. How do you decide where to go and what to order?
경험|기억에 남는 외식|Tell me about a meal out that you remember clearly. Where were you, what did you eat, and what made the occasion special?
경험|처음 방문한 식당|Describe a time you tried a restaurant someone recommended. What were your expectations, and what was the experience actually like?
문제 해결|잘못 나온 음식을 받은 일|Tell me about a time there was a problem with a restaurant order. What did you say to the staff, and how did they respond?
묘사|손님이 많은 식당의 분위기|Describe a restaurant when it is at its busiest. What changes in the sound, the pace of service, or the way people use the space?
비교|예전과 지금의 외식|How has eating out changed in your area? Compare a feature of restaurants today with what you remember from the past.
의견|좋은 식당을 판단하는 기준|What matters most when judging a restaurant? Explain how you weigh food, service, price, or convenience using a concrete example.
비교|외식과 집에서 대접하기|Compare meeting friends at a restaurant with inviting them to eat at home. When would you choose each?
경험|식당 예약이 예상과 달랐던 일|Tell me about a time your restaurant reservation did not work out as planned. What happened, and how did the group decide where to eat?
`],
    ['library', '도서관과 공공학습공간', `
묘사|가까운 도서관의 모습|Describe a library or public study space you know. What areas does it have, and how are they used?
일상|도서관 이용 과정|Walk me through a normal trip to a library. What do you do when you arrive, and how do you find the things you need?
경험|도서관을 처음 제대로 이용한 날|Tell me about an early library visit you remember. What were you looking for, and what was different from what you expected?
경험|학습공간에서 뜻밖의 도움을 받은 일|Describe a time someone helped you find a book, a room, or information in a public study space. How did it change what you were trying to do?
문제 해결|도서관 예약이나 자료 문제|Tell me about a time a book or room you expected to use was unavailable. What alternative did you find, and how did it work?
묘사|집중하기 좋은 자리|Describe a good spot for working or studying in a public building. What is around it, and what makes it easy to focus?
비교|예전과 지금의 도서관|Compare libraries when you were younger with the ones you know today. How have their equipment or purposes changed?
의견|공공 학습공간 개선|What could improve access to a library for people who cannot visit during normal hours? Explain a proposal and who would benefit.
비교|집에서 공부하기와 도서관|Compare studying at home with studying in a public library. How do the two places affect your concentration and habits?
경험|도서관 행사에 참여한 일|Tell me about an activity you attended at a library or another public learning center. What did you do, and would you go again?
`],
    ['fashion', '패션과 옷차림', `
묘사|평소 즐겨 입는 옷|Describe an outfit you wear frequently. How does it fit your daily activities, and what do you like about it?
일상|옷을 고르는 아침|How do you decide what to wear on a typical day? Explain how the weather, your plans, and comfort affect the decision.
경험|특별한 날 입었던 옷|Tell me about an occasion when you chose a special outfit. How did you choose it, and how did you feel wearing it?
경험|나에게 맞는 스타일을 찾은 경험|Describe a time you tried a style that was new to you. What inspired the change, and what did you learn?
문제 해결|상황에 맞지 않는 옷을 입은 경험|Tell me about a time your clothes were not a good fit for the weather or an event. How did you adapt once you noticed the problem?
묘사|전통 의상 소개|Describe a traditional outfit from your country. When do people wear it, and what details would help a visitor recognize it?
비교|패션 취향의 변화|How is the way you dress now different from the way you dressed several years ago? Explain what brought about the change.
의견|옷을 자주 버리는 문제|What problems can result from buying and replacing clothes too frequently? Discuss one action that could reduce waste.
비교|온라인 옷 쇼핑과 매장 쇼핑|Compare buying clothes online with checking them in a store. When does each method work best for you?
경험|잘못 고른 옷을 교환한 일|Tell me about a time you needed to exchange an item of clothing. Why did it not work for you, and what did you do?
`],
    ['geography', '자연지형과 지역환경', `
묘사|우리나라의 산과 바다|Describe the main geographic features of your country. Where are the mountains, rivers, or coastline, and how do people use those places?
일상|주변 자연에서 하는 활동|What do people near you usually do outdoors? Describe where they go and what they do there at different times of year.
경험|처음 본 인상적인 풍경|Tell me about a time you saw a landscape that was different from anything you had seen before. What surprised you about it?
경험|자연지형과 관련된 기억|Describe a trip or outing connected to a particular landscape. What did you do there, and why do you remember that place?
문제 해결|자연에서 길을 찾기 어려웠던 일|Tell me about a time the terrain made your plans difficult. What did you notice, and how did you find a safer or easier route?
묘사|동네 가까운 자연 공간|Describe a natural area near where you live. What is it like, how do people get there, and what changes with the seasons?
비교|예전과 지금의 지역환경|Compare a natural area today with how it looked in the past. How have buildings, visitors, or conservation efforts changed it?
의견|유명 자연 명소 보호|What should be done to protect a natural site that attracts many visitors? Explain the effect of one problem and propose a solution.
비교|산과 해안 지역 생활|Compare living or spending time in a mountain community with a coastal one. How do the surroundings influence everyday activities?
경험|풍경 때문에 일정을 바꾼 경험|Tell me about a time you changed your route or schedule to see something outdoors. What did you find, and was the change worthwhile?
`],
    ['recycling', '재활용과 생활환경', `
묘사|우리나라 분리배출 방식|Describe how people in your country sort waste for recycling. Who is responsible, and how do the different materials get collected?
일상|평소 분리배출 과정|Walk me through how you prepare your household recycling. Where do you keep it, when do you take it out, and what needs extra attention?
경험|처음 분리배출 규칙을 배운 경험|Tell me about a time you had to learn new recycling rules. What was unfamiliar at first, and how did you find the correct information?
경험|재활용에 관심이 생긴 일|Describe an event that made you think differently about household waste. What did you notice, and how did it affect your habits?
문제 해결|분리배출에서 겪은 어려움|Tell me about a time you were unsure how to dispose of an item. What did you do to find the right place for it?
묘사|동네 재활용 수거 공간|Describe how recycling is collected where you live. What does the collection area look like and how do residents use it?
비교|어릴 때와 지금의 재활용|Compare the way households recycled when you were younger with their practices today. Explain one improvement and one remaining challenge.
의견|분리배출 참여를 높이는 방법|What is one obstacle to recycling correctly in your area? Explain why it happens and suggest how a community could address it.
비교|재사용과 재활용|Compare finding another use for something with sending it for recycling. Give an example of when each is the better option.
경험|분리배출 실수를 바로잡은 경험|Tell me about a time you put something in the wrong collection area or noticed someone had done so. How was the mistake corrected?
`],
    ['industry', '산업과 사회 변화', `
묘사|우리나라의 주요 산업|Describe an important industry in your country. What does it produce, and why is it significant to the people who live there?
일상|생활 속에서 만나는 산업 서비스|Describe an industry you rely on regularly. How do you interact with its products or services over the course of a normal week?
경험|새로운 산업 서비스를 처음 이용한 일|Tell me about a time you first used a service that felt like a major change. What were you trying to do, and how did you react?
경험|지역에 새 일자리가 생긴 경험|Describe a local change related to a new business or employer. How did you notice it, and what did people say about it?
문제 해결|서비스 중단으로 계획이 바뀐 경험|Tell me about a time a change in a public or commercial service disrupted your plans. How did you adapt?
묘사|주변에서 주목하는 사회 이슈|Describe a social issue people around you are discussing. What started the discussion, and why do people care about it?
비교|과거와 현재의 산업 변화|Compare the way a familiar industry operated years ago with how it operates today. What change has made the biggest difference to customers?
의견|사회 이슈가 산업에 미치는 영향|Choose a current issue people discuss in your country. Explain how it affects one industry and what businesses or workers could do in response.
비교|대형 기업과 지역 소규모 사업|Compare buying the same kind of service from a large company and a small local business. What advantages does each offer?
경험|일하는 기술이 바뀐 순간|Describe a time you saw a new tool change the way a job was done. What improved, and what did workers need to learn?
`],
    ['outdoors', '야외 여가활동', `
묘사|좋아하는 야외활동 장소|Describe a place where you enjoy spending time outside. What can people do there, and what do you usually choose to do?
일상|야외로 나가기 전 준비|How do you plan for several hours outdoors? Talk through the route, clothing, supplies, and conditions you consider.
경험|처음 시도한 야외 취미|Tell me about an outdoor activity you tried for the first time. Who introduced it to you, and what was the hardest part?
경험|기억에 남는 야외 나들이|Describe an outdoor outing you remember. Where did you go, what happened, and why was the experience memorable?
문제 해결|야외활동 중 계획이 틀어진 때|Tell me about a time something unexpected affected an outdoor activity. What did you decide to do to keep the outing enjoyable?
묘사|함께 야외활동을 하는 사람|Describe someone you enjoy spending time outdoors with. What do you do together, and how do you decide where to go?
비교|계절에 따라 달라지는 야외활동|Compare the activities you do outdoors in warm weather with what you do in cooler months. What changes in how you prepare?
의견|누구나 이용하기 좋은 야외 공간|What can a city do to make outdoor leisure easier for more people? Explain one improvement and how residents would use it.
비교|실내 여가와 야외 여가|Compare spending time off inside with going outside. Which do you choose under different circumstances, and why?
경험|처음 만난 사람과 함께한 활동|Tell me about a time you joined an outdoor activity with people you had just met. How did you participate, and what did you enjoy?
`],
    ['projects', '프로젝트와 협업', `
묘사|최근 프로젝트 소개|Describe a recent project you worked on. What was the goal, who was involved, and what were you responsible for?
일상|새 프로젝트를 시작하는 과정|How do you usually begin a project with other people? Describe the steps your group takes to agree on a plan.
경험|처음 맡아본 프로젝트 역할|Tell me about a project where you took on a new kind of responsibility. What did you have to learn, and what surprised you?
경험|가장 만족스러웠던 결과|Describe a project you were proud of completing. What did your team accomplish, and which part did you contribute?
문제 해결|프로젝트 일정에 차질이 생긴 경험|Tell me about a time a group project fell behind. How did you identify the problem, change the plan, and get the work finished?
일상|팀원이 역할을 나누는 방식|How do you organize responsibilities when a project involves several people? Give an example of how you track what everyone is doing.
비교|과거와 현재의 협업 방식|Compare the way you used to collaborate with the way your team works now. What changed when you began using different tools or routines?
의견|의견 충돌이 생긴 팀의 개선점|What can a team do when members have very different ideas? Explain one approach that helps people reach a decision.
비교|혼자 하는 작업과 팀 작업|Compare completing a task on your own with doing similar work in a group. Which parts are easier or more difficult in each situation?
경험|다음 프로젝트를 바꾼 교훈|Tell me about a lesson from a project that shaped the way you approached another one. What did you do differently the next time?
`],
    ['holidays', '명절과 전통행사', `
묘사|우리나라의 대표 명절|Describe an important national holiday in your country. When is it celebrated, and what do people typically do?
일상|명절을 준비하는 과정|What preparations do you or people around you make before a holiday? Explain who does what in the days leading up to it.
경험|어릴 때 기억나는 명절|Tell me about a holiday celebration you remember from childhood. Where were you, whom did you see, and what made it memorable?
경험|명절에 예상 밖의 일이 생긴 경험|Describe a holiday when something unusual happened. How did people react, and how did it change the celebration?
문제 해결|명절 모임 일정이 어긋난 때|Tell me about a time a holiday gathering could not go ahead as planned. What did you suggest, and what did people end up doing?
묘사|대표적인 명절 음식|Describe a food associated with a holiday in your country. How is it made or served, and what role does it play in the celebration?
비교|과거와 현재의 명절|Compare how people celebrated a holiday in the past with how they do it today. Name one tradition that has changed and one that continues.
의견|다음 세대에 남기고 싶은 전통|Which holiday custom would you like younger people to keep? Explain why it matters and how it could adapt to their lives.
비교|집에서 보내는 명절과 외출하는 명절|Compare a holiday spent at home with one spent traveling or going out. How do the preparations and atmosphere differ?
경험|명절 모임의 역할을 맡은 경험|Tell me about a celebration where you helped make things happen. What were you responsible for, and what did you do on the day?
`],
  ] },
  { id: 'roleplay', name: '롤플레이', topics: [
    ['booking', '예약과 일정 잡기', `
예약|식당 좌석 예약|You want to book a table for a family celebration. Call the restaurant and ask three or four questions about availability, group seating, and anything the restaurant can do for the occasion.
예약|호텔 객실 예약|You are booking a hotel for a short vacation. Call the front desk and ask questions about room types, the cost, and how late you can check in.
예약|병원 진료 예약|You need to see a doctor this week. Call the clinic, explain when you are free, and ask three questions about available appointments and what to bring.
예약|친구와 해변 약속 잡기|You and a friend want to spend a day at the beach. Call your friend and ask three questions about the timing, how you will get there, and what each of you should bring.
예약|업무 회의 일정 잡기|You need to schedule a meeting with a colleague before a deadline. Call them, ask about their availability, and confirm the time, place, and preparation.
예약|수업 체험 신청|You are considering an evening class. Speak to the school and ask about a trial session, open slots, and anything you need to prepare.
예약|축구장 예약|Your friends want to play soccer this weekend. Call the sports center and ask about available fields, the rental fee, and what happens if it rains.
예약|수리 기사 방문 잡기|An appliance in your home needs repair. Call a service center and arrange a visit by asking about times, fees, and how long the appointment might take.
예약|콘서트 표 예약|You want two seats for a concert. Call the venue, ask for the dates and seat prices that suit your plans, and find out how to reserve the seats.
예약|여행지 체험 예약|You want to try a guided activity during a trip. Call the organizer and ask about starting times, how to join, and whether special equipment is required.
예약|친구와 조깅 약속 잡기|You are planning to go jogging with a friend this weekend. Call your friend and ask three or four questions about the meeting time, the route, and what you should bring.
예약|캠핑장 예약 문의|You are planning a camping trip with friends. Call the campground and ask three or four questions about available sites, facilities, and what happens if the weather is bad.
`],
    ['in-person', '현장에서 정보 확인하기', `
정보 확인|수업 등록 조건 확인|You are at a community center and want to sign up for a class. Ask the person at the desk three or four questions about levels, materials, and registration.
정보 확인|매장에서 제품 기능 확인|You see two similar devices at a store. Ask an employee about the differences between them, what comes with each one, and how you can try them.
정보 확인|호텔 시설 이용 문의|You have just checked in and want to use the hotel's facilities. Ask about the hours, how to gain access, and whether you need to book in advance.
정보 확인|관광 안내소에서 일정 묻기|You have one afternoon to explore a new city. Ask at the visitor center about places to see, how to reach them, and which will still be open.
정보 확인|헬스장 시설과 이용권|You want to try a nearby gym. Ask the staff three questions about facilities, beginner options, and the terms of a membership or day pass.
정보 확인|축제 프로그램 문의|You arrive at a festival without a schedule. Ask a volunteer about the main events, where they take place, and whether you need tickets or reservations.
정보 확인|식당 메뉴 재료 묻기|You are ordering for someone with a dietary restriction. Ask your server what is in two dishes, how they are prepared, and what can be changed.
정보 확인|채용 행사에서 직무 문의|At a job fair, you find a company that interests you. Ask a representative about a typical workday, the recruitment process, and how new hires are trained.
정보 확인|은행에서 서비스 조건 묻기|You are thinking of opening an account. Ask a bank employee three questions about required documents, regular fees, and access to the account.
정보 확인|공연장 좌석 문의|You are at a theater counter and want to choose seats. Ask about the remaining sections, visibility from the seats, and the final price.
정보 확인|새로 이사한 집의 생활 규칙 문의|You have just moved into an apartment. Speak to a neighbor and ask three or four questions about the building's quiet hours, shared facilities, and who to contact if there is a problem.
`],
    ['phone-inquiry', '전화로 문의하기', `
전화 문의|호텔에 현지 날씨 문의|You are leaving for a trip soon. Call the hotel where you will stay and ask about the weather, the clothes you should pack, and how conditions might affect local activities.
전화 문의|친구의 강아지 돌봄 문의|You agreed to look after a friend's dog while they are away. Call your friend and ask three or four questions about feeding, walking, and what to do if the dog needs help.
전화 문의|병원 이용 전 확인 전화|You have a clinic visit scheduled. Call and ask about check-in, what you should bring, and where to go as a first-time visitor.
전화 문의|공연 티켓 구매 문의|You want to buy concert tickets. Call the ticket office and ask about seats for a specific date, ticket prices, and how to collect the tickets.
전화 문의|국내여행 상품 문의|You are interested in a weekend tour in your country. Call the travel office and ask about the itinerary, what the fee covers, and the cancellation policy.
전화 문의|매장 재고와 수령 문의|You found a product online and want to pick it up locally. Call the shop and ask about stock, how long they can hold it, and store hours.
전화 문의|막차 시간 문의|You are going to an evening event in an unfamiliar area. Call a transportation office and ask about the last service, where it leaves from, and what other options you have.
전화 문의|강좌 등록 문의|You want to take a course but have limited free time. Call the provider and ask about evening options, course materials, and what happens if you miss a lesson.
전화 문의|고장 난 기기 수리 비용 문의|Your device stopped working. Call a repair shop and ask what information they need, how they estimate the cost, and when it might be ready.
전화 문의|자원봉사 참여 문의|You want to volunteer at a community center. Call a coordinator and ask about open roles, the time commitment, and how to get started.
`],
    ['requests', '문제 설명과 해결 요청', `
문제 해결|잘못 받은 제품 교환|A store delivered the wrong model. Call to explain what you ordered and what arrived, ask for an exchange, and confirm how the return will work.
문제 해결|호텔 객실 문제 알리기|The heating in your hotel room does not work. Call the front desk, describe how you discovered the problem, and ask for two ways to resolve it.
문제 해결|잘못 나온 식사 주문 고치기|You received a meal that does not match your order. Talk to the server, explain the mistake, and ask what can be done before you need to leave.
문제 해결|틀린 예약 날짜 변경|When you arrive, you learn that your booking was recorded for the wrong date. Explain the details to a staff member and ask for a solution that works today.
문제 해결|수업 일정 문제 조정|A course you have paid for moved to a time you cannot attend. Contact the school, explain the conflict, and request two options to keep taking the course.
문제 해결|취소된 행사 환불 문의|An event was canceled after you paid for your ticket. Call the organizers, explain your situation, and ask when and how they will return your payment.
문제 해결|이웃에게 소음 문제 설명|A recurring noise from next door has been disturbing you at night. Speak to your neighbor, describe when it happens, and suggest a solution you could both agree to.
문제 해결|친구의 강아지를 돌보기 어려운 상황|You promised to look after a friend's dog, but an urgent matter came up. Call your friend, explain what changed, and offer two ways to make sure the dog is cared for.
문제 해결|친구 물건이 고장 난 상황|You borrowed a device from a friend and it stopped working while you were using it. Call to explain what happened and offer two ways to make it right.
문제 해결|운동시설을 이용할 수 없는 상황|The court you reserved is unexpectedly closed. Tell the staff how it affects your group and ask about another court, another time, or a refund.
문제 해결|채용 면접 일정 조정|You arranged a job interview after speaking to a company representative, but you have a conflict on that day. Call the recruiter, explain the situation, and suggest two alternative times.
문제 해결|수리 일정이 지연되는 상황|You arranged to have a broken appliance or device repaired, but the repair has been delayed. Call the service center, explain why you need it soon, and ask for two possible solutions.
문제 해결|봉사활동 일정 충돌|You signed up to volunteer at a community center, but you can no longer attend at the scheduled time. Contact the coordinator, explain the conflict, and suggest two ways you could still help.
문제 해결|은행 계좌 거래 오류|You recently opened a bank account and noticed a transaction you did not make. Call the bank, explain what you found, and ask what steps can be taken to resolve the issue.
`],
    ['alternatives', '계획 변경과 대안 제안', `
대안 제안|구매할 제품이 품절된 상황|A store no longer has the item you agreed to buy for someone. Call that person, explain the situation, and suggest two alternatives they can choose from.
대안 제안|원하는 호텔 방이 없는 상황|Your travel companion asked you to book a particular room, but it is unavailable. Tell them what you found and propose two other arrangements.
대안 제안|교통편을 놓친 상황|You and a friend missed a train and may be late to your next activity. Explain the problem and suggest two different ways to get there.
대안 제안|식당 예약을 못 한 상황|The restaurant your group wanted to visit is fully booked. Call a friend, explain what you learned, and offer two new plans for the meal.
대안 제안|콘서트에 못 가게 된 상황|You bought tickets to a show with a friend, but you can no longer go. Call your friend, explain why, and propose two ways to handle the plans and tickets.
대안 제안|여행 일정을 바꾸는 상황|One stop on your trip is closed for the day. Tell your travel partner what happened and propose two ways to use the time you now have.
대안 제안|가져온 옷을 입기 어려운 상황|You arrive on a trip and the weather is colder than expected. Call a clothing shop, explain what you need, and talk through two possible ways to get suitable clothes.
대안 제안|친구와 해변 약속 변경|Something urgent prevents you from meeting a friend for a beach outing. Call your friend, explain what happened, and offer two alternatives.
대안 제안|친구와 조깅 약속 변경|A friend invited you to go jogging, but you cannot join at the agreed time. Call them, explain why, and suggest two other plans.
대안 제안|캠핑 계획을 바꾸는 상황|The campground has closed temporarily after bad weather. Contact the people you were going with and propose two alternatives for the weekend.
대안 제안|업무 회의 일정 변경|An urgent task prevents you from attending a meeting you scheduled with a colleague. Call the colleague, explain what happened, and suggest two other ways to hold the meeting.
대안 제안|헬스장 이용 계획 변경|You signed up for a class at a gym, but the class has been canceled. Talk to a staff member, explain your situation, and ask about two other ways to use your membership.
`],
  ] },
];

// Related inquiry, problem-solving, and experience questions for numbers 11–13.
const roleplayScenarios = [
  { inquiries: ['booking-1'], problems: ['requests-3', 'requests-4', 'alternatives-4'], experienceTopics: ['restaurants', 'food'] },
  { inquiries: ['in-person-7'], problems: ['requests-3'], experienceTopics: ['restaurants', 'food'] },
  { inquiries: ['booking-2'], problems: ['requests-2', 'requests-4', 'alternatives-2'], experienceTopics: ['hotels'] },
  { inquiries: ['in-person-3'], problems: ['requests-2'], experienceTopics: ['hotels'] },
  { inquiries: ['booking-3', 'phone-inquiry-3'], problems: ['requests-4'], experienceTopics: ['medical-appointments'] },
  { inquiries: ['booking-4'], problems: ['alternatives-8'], experienceTopics: ['beach'] },
  { inquiries: ['booking-5'], problems: ['alternatives-11'], experienceTopics: ['work-background', 'projects', 'appointments'] },
  { inquiries: ['in-person-8'], problems: ['requests-11'], experienceTopics: ['work-background', 'projects'] },
  { inquiries: ['booking-6', 'in-person-1', 'phone-inquiry-8'], problems: ['requests-5'], experienceTopics: ['education-background', 'library'] },
  { inquiries: ['booking-7'], problems: ['requests-10'], experienceTopics: ['soccer'] },
  { inquiries: ['in-person-5'], problems: ['alternatives-12'], experienceTopics: ['health'] },
  { inquiries: ['booking-8'], problems: ['requests-12'], experienceTopics: ['home-background', 'chores', 'technology'] },
  { inquiries: ['phone-inquiry-9'], problems: ['requests-9', 'requests-12'], experienceTopics: ['technology', 'home-background'] },
  { inquiries: ['booking-9', 'phone-inquiry-4', 'in-person-10'], problems: ['alternatives-5', 'requests-6'], experienceTopics: ['concerts', 'movies'] },
  { inquiries: ['booking-10', 'phone-inquiry-5'], problems: ['alternatives-6', 'requests-4'], experienceTopics: ['domestic-travel', 'international-travel'] },
  { inquiries: ['in-person-4'], problems: ['alternatives-6', 'alternatives-3'], experienceTopics: ['domestic-travel', 'international-travel', 'transportation'] },
  { inquiries: ['in-person-6'], problems: ['requests-6'], experienceTopics: ['festivals'] },
  { inquiries: ['in-person-2', 'phone-inquiry-6'], problems: ['requests-1', 'alternatives-1'], experienceTopics: ['technology', 'fashion'] },
  { inquiries: ['phone-inquiry-1'], problems: ['alternatives-7', 'alternatives-6'], experienceTopics: ['weather', 'fashion', 'domestic-travel', 'international-travel'] },
  { inquiries: ['phone-inquiry-2'], problems: ['requests-8'], experienceTopics: ['pets'] },
  { inquiries: ['phone-inquiry-7'], problems: ['alternatives-3'], experienceTopics: ['transportation'] },
  { inquiries: ['phone-inquiry-10'], problems: ['requests-13'], experienceTopics: ['volunteering'] },
  { inquiries: ['in-person-9'], problems: ['requests-14'], experienceTopics: ['banking'] },
  { inquiries: ['in-person-11'], problems: ['requests-7'], experienceTopics: ['home-background', 'chores'] },
  { inquiries: ['booking-11'], problems: ['alternatives-9'], experienceTopics: ['jogging'] },
  { inquiries: ['booking-12'], problems: ['alternatives-10'], experienceTopics: ['camping'] },
];

const questions = questionBank.flatMap(category =>
  category.topics.flatMap(([topicId, topic, entries]) =>
    entries.trim().split('\n').map((entry, index) => {
      const [type, title, prompt] = entry.trim().split('|');
      return { id: `${topicId}-${index + 1}`, category: category.id, topicId, topic, type, title, prompt };
    })
  )
);

const introduction = {
  id: 'intro', category: 'survey', topic: '자기소개', type: '소개', title: '자기소개',
  prompt: 'Let’s begin. Tell me a little about yourself. What do you do these days, and what do you enjoy doing in your free time?',
};

const reportSources = new Map([
  ['6-6', 'https://pepper-day.tistory.com/43', ['park-6', 'park-8', 'recycling-1', 'recycling-7']],
  ['6-6', 'https://96jayy.tistory.com/2', ['soccer-1', 'soccer-2', 'soccer-3', 'phone-inquiry-1', 'alternatives-7']],
  ['6-6', 'https://hoyong13.tistory.com/106', ['domestic-travel-1', 'domestic-travel-3', 'international-travel-4']],
  ['6-6', 'https://coding-meongdo.tistory.com/19', ['international-travel-5']],
  ['6-6', 'https://haley30.tistory.com/317?category=689431', ['international-travel-3', 'geography-1', 'geography-2', 'geography-4']],
  ['6-6', 'https://cookieyam.tistory.com/entry/OPIc-오픽-AL-후기-기출-문제-난이도-6-6', ['pets-5', 'pets-10', 'phone-inquiry-2', 'requests-8', 'weather-1', 'weather-6', 'weather-7']],
  ['6-6', 'https://tashapark.tistory.com/entry/오픽-6-6-시험-후기-ㅎ-한-문제-시간-조절-실패ㅜ-하나-스킵실패ㅜㅠ', ['beach-4', 'beach-5', 'booking-4', 'alternatives-8', 'international-travel-1', 'holidays-1']],
  ['5-5', 'https://ri-ri.tistory.com/13', ['phone-inquiry-4', 'alternatives-5']],
].flatMap(([level, url, ids]) => ids.map(id => [id, { level, url }])));
