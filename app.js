
const DATA=window.FANTA_DATA;
const LP=[25,18,14,11,8,5,3,1];
const KEY='fantanba-v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>{const v=Math.round(n*100)/100;return (Object.is(v,-0)?0:v).toString().replace('.',',')};
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/đ/g,'d').replace(/ł/g,'l').replace(/ø/g,'o').replace(/[^a-z0-9]/g,'');
function surnameKey(name){
  const parts=String(name).trim().split(/\s+/);
  if(parts.length>1&&/^(jr\.?|sr\.?|ii|iii|iv|v)$/i.test(parts[parts.length-1]))parts.pop();
  const surname=parts.length>1?parts[parts.length-1]:parts[0];
  return norm(surname)+'|'+norm(name);
}
const byName=(a,b)=>surnameKey(a.n||a).localeCompare(surnameKey(b.n||b));
function displaySurname(name){
  const parts=String(name).trim().split(/\s+/);
  if(parts.length>1&&/^(jr\.?|sr\.?|ii|iii|iv|v)$/i.test(parts[parts.length-1]))parts.pop();
  return parts.length>1?parts[parts.length-1]:parts[0];
}

/* ---------- infortuni: ultimo report scaricato automaticamente (aggiornato in background) ---------- */
const INJ_LIVE=window.FANTA_INJ||null;

/* ---------- svincolati: dati di partenza, stagione 2026/27 (partite fino al 27/12) ---------- */
// [nome, squadra NBA, ruolo C/A/G (listone Dunkest), partite, media fantapunti con le nostre regole]
// squadre al 28/12. '-' = oggi senza squadra NBA: NON compare negli svincolati finché non torna in un boxscore.
// REGOLA LEGA (rose): chi viene tagliato resta assegnato all'ultima squadra finché non ne cambia una.
const FA_BASE=[["Victor Wembanyama","SAS","C",30,62.19],["Luka Dončić","LAL","G",25,54.89],["Giannis Antetokounmpo","MIA","A",30,53.48],["Nikola Jokić","DEN","C",30,53.37],["Cooper Flagg","DAL","A",29,51.73],["Jayson Tatum","BOS","A",28,47.36],["Anthony Davis","WAS","A",27,47.23],["Alperen Şengün","HOU","C",28,46.77],["Scottie Barnes","TOR","A",20,46.69],["Karl-Anthony Towns","NYK","C",30,45.66],["Anthony Edwards","MIN","G",4,45.47],["Shai Gilgeous-Alexander","OKC","G",30,44.31],["Franz Wagner","ORL","A",23,44.23],["Cade Cunningham","DET","G",15,44.19],["Paolo Banchero","ORL","A",2,41.82],["Jamal Murray","DEN","G",29,41.32],["Deni Avdija","POR","A",30,40.74],["Jalen Johnson","ATL","A",21,40.0],["Stephen Curry","GSW","G",19,39.0],["Joel Embiid","PHI","C",22,38.96],["Bam Adebayo","MIA","C",32,38.62],["Darius Acuff Jr.","SAC","G",30,38.42],["Tyrese Haliburton","IND","G",8,38.09],["Donovan Mitchell","CLE","G",31,38.05],["Jalen Brunson","NYK","G",31,37.66],["Tyrese Maxey","PHI","G",31,37.2],["LeBron James","PHI","A",24,36.67],["Austin Reaves","LAL","G",26,36.61],["Domantas Sabonis","SAC","C",29,36.3],["Devin Booker","PHX","G",31,36.17],["Trae Young","WAS","G",33,35.41],["Kawhi Leonard","TOR","A",2,34.92],["Zion Williamson","NOP","A",29,34.85],["James Harden","CLE","G",30,34.45],["Walker Kessler","LAL","C",31,34.37],["Julius Randle","BRK","A",32,34.28],["Stephon Castle","SAS","G",33,34.01],["Keyonte George","UTA","G",32,33.94],["Yaxel Lendeborg","GSW","A",32,33.82],["Pascal Siakam","IND","A",30,33.41],["Cameron Boozer","MEM","A",20,33.08],["Ausar Thompson","DET","A",31,32.96],["Dyson Daniels","ATL","G",31,32.9],["Immanuel Quickley","TOR","G",28,32.7],["Cedric Coward","MEM","G",33,32.61],["Ty Jerome","MEM","G",19,32.59],["Evan Mobley","CLE","A",21,32.48],["Kevin Durant","HOU","A",31,32.32],["Naz Reid","CHA","A",30,32.25],["Kyrie Irving","DAL","G",20,32.04],["LaMelo Ball","MIN","G",26,31.86],["Chet Holmgren","OKC","A",3,31.68],["Josh Giddey","CHI","G",29,31.63],["Jaylen Brown","PHI","A",21,31.6],["Dylan Harper","SAS","G",27,31.46],["Donovan Clingan","POR","C",32,31.44],["Davion Mitchell","MIA","G",31,31.42],["RJ Barrett","TOR","A",22,31.18],["Tyler Herro","MIL","G",27,31.1],["Michael Porter Jr.","NOP","A",30,30.96],["Jaden McDaniels","MIN","A",32,30.59],["AJ Dybantsa","WAS","A",29,30.51],["Onyeka Okongwu","ATL","C",31,30.47],["Amen Thompson","HOU","G",30,30.2],["Damian Lillard","POR","G",18,30.2],["Ja Morant","POR","G",16,30.03],["Caleb Wilson","CHI","A",11,29.69],["Paul George","BOS","A",25,29.68],["Darius Garland","LAC","G",28,29.65],["Brandon Miller","CHA","A",29,29.44],["Lauri Markkanen","UTA","A",17,29.05],["Kyshawn George","WAS","A",31,29.0],["Brandin Podziemski","GSW","G",30,28.97],["Jarrett Allen","CLE","C",29,28.97],["Nickeil Alexander-Walker","ATL","G",31,28.64],["Anthony Black","ORL","G",27,28.28],["VJ Edgecombe","PHI","G",31,28.28],["Miles Bridges","PHX","A",31,28.2],["Isaiah Hartenstein","OKC","C",29,28.01],["Rudy Gobert","MIN","C",31,27.87],["Zach LaVine","SAC","G",23,27.87],["Ayo Dosunmu","MIN","G",33,27.75],["Ivica Zubac","IND","C",27,27.75],["Cam Spencer","MEM","G",34,27.68],["Desmond Bane","ORL","G",30,27.68],["Moussa Diabaté","CHA","C",25,27.63],["Derrick White","BOS","G",29,27.46],["Jeremiah Fears","NOP","G",33,27.44],["Trey Murphy III","BRK","A",23,26.94],["Ajay Mitchell","OKC","G",25,26.9],["Aday Mara","OKC","C",27,26.8],["Darryn Peterson","UTA","G",27,26.8],["Jalen Duren","DET","C",3,26.56],["Norman Powell","CHI","G",21,26.53],["Jabari Smith Jr.","HOU","A",30,26.5],["Jalen Smith","CHI","C",24,26.3],["OG Anunoby","NYK","A",26,26.29],["Kel'el Ware","MIL","C",33,26.28],["Andrew Nembhard","IND","G",28,26.23],["Brandon Ingram","LAC","A",14,25.94],["Jalen Suggs","ORL","G",23,25.94],["Jrue Holiday","POR","G",27,25.87],["Coby White","CHA","G",21,25.83],["Day'Ron Sharpe","BRK","C",31,25.83],["Wendell Carter Jr.","ORL","C",30,25.67],["De'Aaron Fox","SAS","G",22,25.47],["Jusuf Nurkić","UTA","C",12,25.34],["Fred VanVleet","HOU","G",26,25.19],["P.J. Washington","DAL","A",22,24.91],["Jalen Williams","OKC","A",3,24.86],["Ace Bailey","UTA","A",33,24.77],["Daniss Jenkins","DET","G",32,24.66],["Jonathan Kuminga","MIN","A",31,24.52],["Saddiq Bey","NOP","A",33,24.27],["CJ McCollum","ATL","G",14,24.26],["Collin Murray-Boyles","TOR","A",25,24.2],["Matas Buzelis","CHI","A",31,24.0],["Paul Reed","DET","A",26,23.99],["Jaime Jaquez Jr.","MIL","A",24,23.97],["Devin Vassell","SAS","G",31,23.94],["Rui Hachimura","DEN","A",25,23.93],["Ryan Rollins","MIL","G",31,23.8],["Derik Queen","NOP","C",33,23.78],["Neemias Queta","BOS","C",28,23.65],["Josh Hart","NYK","A",27,23.53],["Daniel Gafford","DAL","C",30,23.51],["Brayden Burries","MIL","G",33,23.44],["Alex Sarr","WAS","C",32,23.05],["Tre Jones","CHI","G",31,22.93],["Payton Pritchard","BOS","G",28,22.88],["Isaiah Joe","DET","G",21,22.77],["Jalen Green","NOP","G",30,22.7],["Tobias Harris","SAS","A",7,22.59],["Kyle Kuzma","MIL","A",26,22.57],["Brook Lopez","LAC","C",31,22.56],["Dillon Brooks","PHX","A",27,22.52],["Grayson Allen","CHA","G",26,22.42],["Jared McCain","OKC","G",32,22.37],["Jakob Poeltl","TOR","C",26,22.13],["Toumani Camara","POR","A",32,22.02],["Mikel Brown Jr.","BRK","G",27,22.01],["Christian Braun","DEN","G",29,21.97],["Mikal Bridges","NYK","A",32,21.95],["Tari Eason","HOU","A",31,21.93],["De'Andre Hunter","SAC","A",28,21.67],["Dejounte Murray","PHX","G",18,21.21],["Duncan Robinson","DET","A",25,21.16],["Collin Gillespie","PHX","G",26,21.0],["Bones Hyland","MIN","G",29,20.99],["Aaron Wiggins","ATL","G",26,20.94],["Jaxson Hayes","UTA","C",29,20.82],["Peyton Watson","CLE","G",27,20.8],["Kelly Oubre Jr.","IND","A",30,20.65],["Cameron Johnson","DEN","A",27,20.57],["Aaron Gordon","LAC","A",27,20.45],["Jaren Jackson Jr.","UTA","A",11,20.41],["Myles Turner","MIL","C",19,20.41],["Tristan Da Silva","ORL","A",29,20.41],["De'Anthony Melton","GSW","G",24,20.38],["Derrick Jones Jr.","DEN","A",29,20.34],["Aaron Nesmith","IND","A",28,20.27],["Klay Thompson","MIA","G",31,20.22],["Quentin Grimes","LAL","G",30,20.21],["Precious Achiuwa","SAC","A",27,20.17],["Terrence Shannon Jr.","MIN","G",23,20.09],["John Collins","DET","A",31,20.01],["Julian Champagnie","SAS","A",34,19.97],["Justin Champagnie","WAS","G",4,19.7],["Kevin Huerter","DET","G",31,19.59],["Keegan Murray","SAC","A",17,19.48],["Nolan Traoré","BRK","G",14,19.32],["Charles Bassey","GSW","C",30,18.88],["Kingston Flemings","ATL","G",27,18.74],["Zach Edey","MEM","C",28,18.66],["Alex Caruso","OKC","G",21,18.59],["Donte DiVincenzo","MIN","G",1,18.59],["Ja'Kobe Walter","TOR","G",31,18.57],["Nic Claxton","CHI","C",21,18.53],["Obi Toppin","IND","A",29,18.48],["T.J. McConnell","IND","G",18,18.33],["Pelle Larsson","MIA","G",28,18.22],["Naji Marshall","DAL","A",26,18.15],["Jordan Goodwin","PHX","G",27,18.05],["Zaccharie Risacher","DAL","A",30,18.04],["Brice Sensabaugh","UTA","A",33,18.03],["Kris Dunn","DEN","G",30,18.02],["Kevin Porter Jr.","ORL","G",12,17.98],["Jamal Shead","TOR","G",31,17.89],["Keaton Wagler","LAC","G",30,17.86],["Quenton Jackson","IND","G",21,17.82],["Buddy Hield","CHI","G",29,17.54],["Dennis Schröder","CHA","G",20,17.48],["Cam Thomas","UTA","",12,17.47],["Yves Missi","NOP","C",21,17.41],["Draymond Green","GSW","A",24,17.4],["Max Strus","LAC","G",25,17.33],["Caleb Martin","DAL","A",23,17.3],["Egor Dëmin","BRK","G",25,17.14],["Keldon Johnson","SAS","A",25,17.12],["Javon Small","MEM","G",26,17.1],["Danny Wolf","BRK","A",27,17.06],["Kenrich Williams","OKC","G",32,17.04],["Brandon Williams","GSW","G",25,16.96],["Julian Strawther","DEN","G",14,16.92],["Khaman Maluach","PHX","C",31,16.82],["Landry Shamet","NYK","G",28,16.8],["Luguentz Dort","ATL","G",29,16.76],["Gui Santos","GSW","A",29,16.75],["Isaiah Stewart","MEM","A",28,16.68],["Meleek Thomas","CLE","G",27,16.64],["Robert Williams","POR","C",25,16.59],["Jerami Grant","MEM","A",24,16.28],["Scoot Henderson","POR","G",32,16.22],["Joan Beringer","MIN","A",25,16.19],["Dominick Barlow","PHI","A",14,16.08],["Mo Bamba","UTA","C",20,15.89],["Mitchell Robinson","BOS","C",24,15.87],["Reed Sheppard","HOU","G",28,15.87],["Bobby Portis","MIA","A",32,15.86],["Sam Merrill","CLE","G",26,15.84],["DeMar DeRozan","-","A",26,15.77],["Jake LaRavia","LAL","A",31,15.6],["Jaylen Wells","MEM","A",34,15.56],["Isaiah Jackson","LAC","A",26,15.54],["Morez Johnson Jr.","DAL","A",29,15.5],["Trey Lyles","MIN","A",33,15.45],["Sandro Mamukelashvili","LAL","A",32,15.32],["Matisse Thybulle","LAL","A",31,15.25],["Oso Ighodaro","PHX","C",29,15.2],["Ryan Kalkbrenner","CHA","C",30,15.09],["Kasparas Jakučionis","MIL","G",22,15.04],["Maxime Raynaud","SAC","C",10,14.98],["Mario Hezonja","CLE","A",24,14.97],["Goga Bitadze","ORL","C",25,14.94],["Collin Sexton","LAL","G",31,14.69],["Jordan Poole","BRK","G",28,14.64],["Bennett Stirtz","OKC","G",32,14.63],["Dean Wade","PHI","A",20,14.57],["Jock Landale","ATL","C",18,14.46],["Andrew Wiggins","MIA","A",30,14.4],["Corey Kispert","ATL","A",23,14.38],["Ron Holland","DET","A",29,14.35],["Baylor Scheierman","BOS","G",30,14.22],["Noah Clowney","BRK","A",32,14.09],["Ziaire Williams","LAL","A",29,14.0],["Marcus Smart","HOU","G",25,13.99],["Isaac Okoro","CHI","A",31,13.94],["Jamison Battle","TOR","A",27,13.88],["Sidy Cissoko","POR","G",32,13.88],["Cason Wallace","OKC","G",3,13.79],["Sam Hauser","BOS","A",31,13.78],["Santi Aldama","DAL","A",21,13.76],["Nikola Vučević","ORL","C",28,13.6],["Taylor Hendricks","MEM","A",29,13.46],["Isaiah Collier","UTA","G",22,13.43],["Ousmane Dieng","MIL","A",22,13.31],["Patrick Williams","CHI","A",22,13.26],["Zuby Ejiofor","ATL","A",25,13.19],["Moritz Wagner","BRK","A",23,13.15],["Thomas Bryant","CLE","C",23,13.02],["Al Horford","GSW","C",28,12.99],["Anfernee Simons","PHI","G",32,12.93],["Bilal Coulibaly","WAS","G",32,12.83],["Allen Graves","TOR","A",31,12.79],["Andre Drummond","NYK","C",22,12.79],["Trevon Brazile","DEN","A",25,12.75],["Scotty Pippen Jr.","MEM","G",15,12.65],["Malik Monk","SAC","G",26,12.64],["Walter Clayton","DAL","G",29,12.46],["Jarace Walker","IND","A",24,12.29],["Christian Anderson Jr.","CHA","G",30,12.27],["Grant Williams","CHA","A",18,12.25],["Ryan Conwell","MIA","G",30,12.19],["Jalen Slawson","IND","A",29,12.08],["Kris Murray","MEM","A",29,12.05],["Tyrese Proctor","CLE","G",27,12.05],["Jaylin Sellers","CHI","",9,11.85],["Kentavious Caldwell-Pope","PHI","G",32,11.82],["Marvin Bagley III","DEN","A",30,11.8],["Jaylon Tyson","CLE","G",17,11.7],["John Ukomadu","WAS","",4,11.69],["Kobe Sanders","LAC","G",30,11.69],["Leonard Miller","CHI","A",18,11.64],["Ryan Dunn","PHX","A",31,11.58],["Gradey Dick","LAC","G",24,11.56],["Nikola Jović","MIA","A",23,11.56],["Mike Conley","BOS","G",13,11.47],["Svi Mykhailiuk","UTA","G",28,11.45],["GG Jackson II","MEM","A",12,11.27],["Leaky Black","SAC","",24,11.23],["Miles McBride","NYK","G",21,11.23],["Luka Garza","BOS","C",28,11.03],["Nate Ament","MIL","A",27,10.99],["Grant Nelson","BRK","",16,10.97],["Hannes Steinbach","CHA","C",11,10.97],["Jabari Walker","PHI","A",26,10.89],["Tyler Bilodeau","BRK","A",7,10.88],["Tre Johnson","WAS","G",30,10.86],["Javonte Green","DET","G",27,10.85],["Karlo Matković","NOP","A",20,10.85],["Sion James","CHA","G",30,10.83],["Trendon Watford","NOP","A",19,10.82],["Baba Miller","LAC","A",25,10.7],["Clint Capela","HOU","C",13,10.69],["Jay Huff","IND","C",25,10.66],["Tidjane Salaün","CHA","A",27,10.6],["Luke Kennard","PHX","G",25,10.58],["Braden Smith","IND","G",18,10.55],["Max Christie","DAL","G",27,10.45],["Steven Adams","HOU","C",13,10.42],["Jordan Hawkins","CHI","G",18,10.41],["Tyler Kolek","NYK","G",27,10.41],["Gary Payton II","GSW","G",29,10.37],["Jordan Walsh","BOS","G",29,10.37],["Bryce McGowens","NOP","G",19,10.32],["Will Richard","GSW","G",29,10.28],["Georges Niang","GSW","A",32,10.25],["Yanic Konan Niederhäuser","LAC","C",10,10.16],["Pete Nance","MIL","A",16,10.07],["DeAndre Jordan","NOP","C",10,10.05],["Adem Bona","PHI","A",24,9.98],["Herbert Jones","NOP","A",31,9.95],["Luke Kornet","SAS","C",31,9.91],["Deandre Ayton","WAS","C",25,9.73],["A.J. Green","MIL","G",32,9.71],["Carter Bryant","SAS","A",33,9.7],["Jaylin Williams","OKC","A",12,9.65],["Zyon Pullin","MIN","G",18,9.63],["Tobe Awaka","CHI","A",5,9.6],["Dylan Cardwell","SAC","C",20,9.58],["Keon Ellis","BRK","G",29,9.55],["Ebuka Okorie","DET","G",15,9.49],["Noa Essengue","CHI","A",27,9.45],["Norchad Omier","CLE","A",12,9.41],["RayJ Dennis","ATL","G",11,9.41],["Craig Porter Jr.","CLE","G",22,9.39],["Trayce Jackson-Davis","TOR","A",15,9.38],["Jase Richardson","ORL","G",19,9.35],["Royce O'Neale","CHA","A",20,9.25],["Nikola Topić","OKC","G",12,9.23],["Jalen Pickett","LAC","G",11,9.2],["Gary Trent Jr.","POR","G",16,9.06],["Micah Peavy","OKC","G",21,8.97],["Josh Okogie","UTA","G",32,8.93],["Tolu Smith","DET","A",19,8.85],["Hugo González","BOS","G",31,8.83],["Tyreke Key","TOR","",1,8.82],["Jaylen Clark","MIN","G",17,8.81],["Jose Alvarado","NYK","G",24,8.77],["Elijah Harkless","DET","G",13,8.73],["Will Riley","WAS","A",30,8.64],["Larry Nance Jr.","IND","A",29,8.61],["LJ Cryer","GSW","G",18,8.59],["Kyle Filipowski","UTA","C",21,8.51],["Nate Bittle","TOR","C",8,8.48],["Jaron Pierre Jr.","NOP","G",7,8.35],["Graham Ike","GSW","",17,8.29],["Bub Carrington","WAS","G",27,8.28],["Zach Collins","CHI","A",19,8.27],["Drew Peterson","-","",2,8.25],["Alijah Martin","TOR","G",29,8.22],["James Wiseman","NYK","",21,8.12],["Jevon Carter","ORL","G",25,8.06],["Tim Hardaway Jr.","MIA","A",17,8.05],["Jarred Vanderbilt","LAL","A",23,8.02],["Jordan McLaughlin","SAS","G",24,7.99],["Blake Wesley","IND","G",7,7.98],["Jamaree Bouyea","PHX","G",17,7.93],["Josh Green","UTA","G",20,7.88],["Bennedict Mathurin","NOP","G",13,7.86],["Johnny Furphy","IND","G",4,7.75],["Ryan Nembhard","DEN","G",15,7.74],["Asa Newell","ATL","A",5,7.72],["Jonathan Mogbo","SAC","A",5,7.69],["Dru Smith","MIA","G",16,7.45],["Carson Cooper","LAL","",5,7.33],["Sergio de Larrea","DAL","G",6,7.29],["Cam Whitmore","DEN","A",4,7.26],["Adou Thiero","LAL","A",15,7.21],["Bogdan Bogdanović","HOU","G",27,7.18],["Bryce Hopkins","DEN","",11,7.17],["Jayson Kent","POR","A",21,7.16],["Emanuel Sharp","SAC","G",30,6.92],["Oscar Tshiebwe","HOU","C",13,6.91],["Nique Clifford","OKC","G",29,6.85],["Tarris Reed Jr.","SAS","C",22,6.84],["Dailyn Swain","CHI","A",10,6.82],["Micah Potter","POR","C",20,6.82],["Joshua Jefferson","BRK","A",5,6.81],["Harrison Barnes","SAS","A",29,6.74],["Chaney Johnson","BRK","A",19,6.7],["Gabe Vincent","SAC","G",13,6.68],["Jordan Clarkson","NYK","G",15,6.65],["Olivier-Maxence Prosper","MEM","A",23,6.65],["Mohamed Diawara","NYK","A",16,6.6],["Myron Gardner","MIA","A",22,6.57],["Ben Saraf","BRK","G",2,6.55],["Spencer Jones","DEN","A",13,6.48],["Rayan Rupert","PHI","G",6,6.46],["Jamal Cain","ORL","A",24,6.4],["Ja'Kobi Gillespie","SAS","G",14,6.36],["Caris LeVert","MIL","G",11,6.3],["Josh Dix","OKC","",16,6.28],["Khris Middleton","WAS","A",23,6.27],["Kobe Brown","IND","A",11,6.16],["Jalen Wilson","ATL","A",4,6.14],["Malachi Smith","TOR","G",12,6.11],["Simone Fontecchio","MIA","A",16,6.07],["Vít Krejčí","POR","G",7,6.05],["Tristan Enaruna","-","A",3,6.04],["Quinten Post","MEM","C",17,5.94],["Tony Bradley","-","C",9,5.81],["Yang Hansen","POR","C",14,5.8],["Marcus Sasser","DAL","G",17,5.71],["Chris Cenac Jr.","BOS","A",11,5.6],["Jahmai Mashack","MEM","G",20,5.59],["Cormac Ryan","MIL","G",5,5.44],["Pacôme Dadiet","NYK","A",17,5.4],["Nick Martinelli","LAC","A",11,5.37],["Labaron Philon Jr.","PHI","G",22,5.24],["Chris Youngblood","POR","G",11,5.2],["Daeqwon Plowden","SAC","G",21,5.14],["Dalen Terry","-","A",2,5.1],["Josh Minott","BRK","A",16,5.07],["Branden Carlson","POR","C",19,5.0],["Tyus Jones","DEN","G",22,4.92],["Cam Christie","LAC","G",14,4.84],["Brooks Barnhizer","OKC","A",20,4.78],["Riley Minix","-","A",4,4.74],["Kyle Anderson","TOR","A",15,4.67],["Kevon Looney","LAL","C",8,4.62],["Ron Harper Jr.","BOS","G",19,4.59],["Jericho Sims","MIL","C",19,4.57],["Cameron Carr","LAL","G",11,4.55],["Colin Castleton","ORL","C",9,4.54],["Justin Edwards","PHI","A",16,4.52],["Tacko Fall","PHI","",13,4.52],["Chaz Lanier","DET","G",18,4.42],["Taurean Prince","DET","A",3,4.34],["John Tonje","POR","G",8,4.22],["Rafael Castro","ATL","",1,4.2],["Zack Austin","CLE","",4,4.2],["Malevy Leons","GSW","A",15,4.14],["Dalton Knecht","NYK","G",10,4.13],["Zeke Nnaji","LAC","A",8,4.11],["Rasheer Fleming","PHX","A",16,4.09],["Liam McNeeley","CHA","A",11,3.99],["PJ Hall","CHA","C",2,3.95],["Drake Powell","BRK","G",5,3.86],["Alex Morales","ORL","G",16,3.83],["Johni Broome","MIN","",9,3.83],["Pat Spencer","PHX","G",9,3.81],["Dillon Mitchell","BOS","A",3,3.75],["Kam Jones","MIL","G",1,3.5],["Quadir Copeland","HOU","G",1,3.5],["Alpha Diallo","DEN","A",12,3.43],["Isaiah Crawford","HOU","A",20,3.42],["Jaden Hardy","LAL","G",10,3.33],["Koa Peat","PHX","A",14,3.29],["Jaden Bradley","TOR","G",11,3.25],["Moussa Cissé","DAL","C",19,3.15],["Terance Mann","NOP","G",14,3.12],["Tobi Lawal","DAL","A",8,3.12],["Duop Reath","PHX","",10,3.1],["Malik Dia","NOP","",2,3.1],["Bogoljub Markovic","MIL","A",6,3.0],["Devin Carter","BOS","G",4,3.0],["Julian Phillips","HOU","A",1,3.0],["Mason Plumlee","-","",2,2.95],["David Jones García","SAS","G",11,2.91],["Karim López","MEM","A",7,2.78],["Nick Richards","MIA","C",12,2.76],["Julian Reese","NOP","A",6,2.69],["Bruce Thornton","HOU","G",16,2.62],["Tre Mann","WAS","G",15,2.61],["Isaiah Evans","MIN","A",10,2.54],["Isaac Jones","DET","A",9,2.45],["AJ Johnson","NOP","G",7,2.33],["Dorian Finney-Smith","ATL","A",10,2.27],["Lawson Lovering","-","",7,2.25],["Jae'Sean Tate","HOU","A",18,2.22],["Ernest Udeh Jr.","CLE","C",1,2.2],["Caleb Love","PHI","G",6,2.0],["Alex Karaban","SAC","A",10,1.94],["Jett Howard","DAL","G",8,1.92],["DaRon Holmes","DEN","A",8,1.9],["Felix Okpara","WAS","C",5,1.78],["Anthony Gill","WAS","A",8,1.76],["Cody Williams","MIN","A",15,1.47],["Bronny James","LAL","G",9,1.37],["Chris Mañon","LAL","G",2,1.35],["Jonas Aidoo","UTA","",1,1.2],["Ben Sheppard","IND","G",1,1.13],["Keshad Johnson","MIA","A",3,1.11],["Kon Knueppel","CHA","G",1,1.0],["Maliq Brown","SAS","A",3,0.81],["Khalifa Diop","CLE","",3,0.49],["Tyler Nickel","NYK","A",4,0.23],["Adam Flagler","-","G",0,0],["Ak Okereke","-","A",0,0],["Alex Toohey","-","A",0,0],["Andre Jackson Jr","-","G",0,0],["Antonio Reeves","-","G",0,0],["Ariel Hukporti","PHI","C",0,0],["Arthur Kaluma","LAL","A",0,0],["Ben Simmons","SAC","G",0,0],["Bez Mbeng","-","G",0,0],["Blake Hinson","-","A",0,0],["Bradley Beal","LAC","G",0,0],["Bruce Brown","-","G",0,0],["Caleb Houstan","-","G",0,0],["Chris Livingston","-","A",0,0],["Christian Koloko","-","C",0,0],["Chucky Hepburn","UTA","G",0,0],["Cj Huntley","-","A",0,0],["Curtis Jones","-","G",0,0],["David Roddy","-","A",0,0],["Dereck Lively II","DAL","C",0,0],["Dillon Jones","-","A",0,0],["Drew Timme","PHX","A",1,0.0],["Duke Miles","-","G",0,0],["Dwight Powell","-","C",0,0],["Emanuel Miller","-","A",0,0],["Enrique Freeman","-","A",0,0],["Gary Harris","-","G",0,0],["Harrison Ingram","UTA","A",1,0.0],["Hayden Gray","-","G",0,0],["Haywood Highsmith","-","A",0,0],["Henri Veesaar","ATL","C",0,0],["Isaiah Livers","-","A",0,0],["Izaiyah Nelson","ORL","A",0,0],["Jack Kayil","-","G",0,0],["Jahmir Young","-","G",0,0],["Jamir Watkins","WAS","A",0,0],["Jayden Quaintance","SAS","A",0,0],["Jeff Green","-","A",0,0],["Jeremy Sochan","-","A",0,0],["Jimmy Butler","GSW","A",0,0],["John Poulakidas","-","G",0,0],["Jonathan Isaac","ORL","A",0,0],["Jordan Miller","LAC","G",0,0],["Kennedy Chandler","-","G",0,0],["Kenyon Martin Jr","-","A",0,0],["Kevin Love","-","A",0,0],["Kevin Mccullar Jr","-","G",0,0],["Kj Simpson","-","G",0,0],["Kobe Bufkin","-","G",1,0.0],["Koby Brea","-","G",0,0],["Kristaps Porzingis","GSW","C",0,0],["Kylan Boswell","CHA","G",0,0],["Kyle Lowry","-","G",0,0],["Malique Lewis","-","A",0,0],["Marjon Beauchamp","-","A",0,0],["Mark Williams","PHX","C",0,0],["Max Shulga","-","G",0,0],["Michael Ajayi","CHA","G",0,0],["Milos Uzan","-","G",0,0],["Moses Moody","GSW","G",0,0],["Mouhamed Gueye","ATL","A",0,0],["Nae'qwan Tomlin","CLE","A",0,0],["Narcisse Ngoy","-","C",0,0],["Nate Williams","-","G",0,0],["Noah Penda","ORL","G",0,0],["Otega Oweh","-","G",0,0],["Pat Connaughton","-","G",0,0],["Reece Beekman","-","",1,0.0],["Richie Saunders","MEM","G",0,0],["Rob Dillingham","-","G",0,0],["Sean Pedulla","SAC","G",0,0],["Seth Curry","-","G",0,0],["Shaedon Sharpe","POR","G",0,0],["Sharife Cooper","-","G",0,0],["Taelon Peter","-","G",0,0],["Taj Gibson","-","A",0,0],["Tamar Bates","-","G",0,0],["Tarik Biberovic","DAL","A",0,0],["Thanasis Antetokounmpo","-","A",0,0],["Thomas Sorber","OKC","C",0,0],["Trevor Keels","-","G",0,0],["Trey Alexander","-","G",0,0],["Trey Jemison","-","C",0,0],["Trey Kaufman-renn","-","A",0,0],["Tristan Vukcevic","WAS","A",0,0],["TyTy Washington","-","G",0,0],["Ugonna Onyenso","DET","C",0,0],["Vladislav Goldin","MIA","C",0,0],["Vsevolod Ishchenko","-","G",0,0],["Xavier Tillman","-","A",0,0],["Yuki Kawamura","-","G",0,0],["Jaden Akins","NYK","",3,-0.15],["Rocco Zikarsky","MIN","C",2,-0.15],["Tre Donaldson","MIA","A",4,-0.15],["Amari Williams","BOS","A",1,-2.08]];
const FA_CUTOFF='2026-12-27'; // le partite fino a questa data sono gia' comprese in FA_BASE

/* ---------- stato ---------- */
let S=load();
if(!S.rose)S.rose=clone(DATA.rose);
if(!S.credits)S.credits=clone(DATA.credits||{});
if(!S.usernames)S.usernames={};
if(!S.gameResults)S.gameResults={};
if(!S.injuries)S.injuries=[];
if(!S.injuriesUpdated)S.injuriesUpdated='';
if(!S.injuriesUpdatedISO)S.injuriesUpdatedISO='';
if(!S.calendar)S.calendar={};
if(typeof INJ_LIVE==='object'&&INJ_LIVE&&INJ_LIVE.updated&&(!S.injuriesUpdatedISO||new Date(INJ_LIVE.updated).getTime()>new Date(S.injuriesUpdatedISO).getTime())){
  S.injuries=INJ_LIVE.list;
  S.injuriesUpdatedISO=INJ_LIVE.updated;
  S.injuriesUpdated=new Date(INJ_LIVE.updated).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'});
  S.injuriesAuto=true;
}
S.teams.forEach(migrateTeam);
faState(S);
let ui={editRose:false,editP:null,tab:'giornata',team:0,edit:false,paste:'',confirm:false,teamR:0,editTot:false,backup:'',msg:'',trade:{teamA:0,teamB:1,selA:new Set(),selB:new Set(),warn:[]},lineupPaste:'',lineupMsg:'',scVista:'proposte',scA:null,scOffre:[],scChiede:[],scCrediti:'',scVerso:'do',scConferma:null,injuryPaste:'',injuryMsg:'',injuryFilter:'',newsFilter:'',newsVista:'tutte',prefFilter:'',prefChi:'',prefPiu:false,faFilter:'',faRole:'',numPaste:'',numMsg:'',calBusy:false,calMsg:'',delFoto:null,auto:null,salvoVoti:0,avvisoChiusura:''};
/* ---------- accesso: amministratore (owner) vs resto della lega (sola lettura) ---------- */
let AUTH={ready:false,isOwner:!!window.FANTA.isAdmin,noData:false};
/* ---------- aggiornando la pagina si resta dov'era ---------- */
// Scheda aperta, squadra scelta e prova «come utente» si ricordano finché l'app resta aperta:
// ricaricandola si ritrovano. Valgono solo per chi le aveva (non per chi entra dopo di lui).
const VISTA='fantanba-vista',VISTA_CAMPI=['tab','team','teamR','newsVista','prefChi','scVista','scA'];
let anteprima=false; // l'amministratore sta guardando l'app come un utente normale
const chiSono=()=>window.FANTA?window.FANTA.team+(window.FANTA.isAdmin?' admin':''):'';
function leggiVista(){try{const v=JSON.parse(sessionStorage.getItem(VISTA));return v&&v.chi===chiSono()?v:null}catch(e){return null}}
function ricordaVista(){
  const v={chi:chiSono(),anteprima};
  VISTA_CAMPI.forEach(k=>{v[k]=ui[k]});
  try{sessionStorage.setItem(VISTA,JSON.stringify(v))}catch(e){}
}
// modifiche dell'amministratore non ancora arrivate al server: prima vanno inviate
function modificheInSospeso(){try{return Object.keys(JSON.parse(localStorage.getItem('fantanba-da-inviare'))||{}).length>0}catch(e){return false}}
let REAL_IS_OWNER=true; // valore vero di AUTH.isOwner, salvato a parte così l'amministratore può provare la vista "utente normale" e tornare indietro
let FA_REMOTE=null;
// proposte di scambio fatte o ricevute dalla propria squadra (null finché non sono state lette)
let PROP=null,propLette='',propGiro=0,propInCorso=false;
let MY_ID=null,MY_TEAM=null,FORM_DOCS={},FORM_READY=false,myTeamJumped=false;
if(window.FANTA.team!=null)ui.team=window.FANTA.team;
const MUT_IDS=new Set(['saveP','delP','addBox','clearBox','undoBox','closeYes','undoBtn','doImport','resetYes','doTrade','undoTrade','applyLineups','applyInjuries','clearInjuries','applyNumbers','addTurno','addUtente']);
const MUT_SEL='#saveP,#delP,#addBox,#clearBox,#undoBox,#closeYes,#undoBtn,#doImport,#resetYes,#doTrade,#undoTrade,#applyLineups,#applyInjuries,#clearInjuries,#applyNumbers,#csvFile,#addTurno,#calPhoto,#newTurnoN,#newTurnoAt,[data-cred],[data-coach],[data-tot],[data-pubturno],[data-delturno],[data-turnoat],[data-fapos],[data-pen],#addUtente,[data-udel],[data-uteam],[data-ucod],[data-uinvia]';
function canEditTeam(i){return AUTH.isOwner||(MY_TEAM!=null&&MY_TEAM===i)}
/* ---------- turni: blocco orario delle formazioni dentro la giornata ---------- */
// Roma è sempre CET (+1) o CEST (+2): per salvare/leggere un orario "all'italiana" in modo
// corretto tutto l'anno calcolo l'offset vero per quell'istante invece di darlo per scontato.
function romeLocalToUTC(y,mo,d,hh,mi){
  const guess=Date.UTC(y,mo-1,d,hh,mi);
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(guess);
  const g=k=>+p.find(x=>x.type===k).value;
  const shown=Date.UTC(g('year'),g('month')-1,g('day'),g('hour')%24,g('minute'));
  return new Date(2*guess-shown);
}
function isoToRomeInput(iso){ // per il value di <input type=datetime-local>, come se Roma fosse "locale"
  const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Rome',hour12:false,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date(iso));
  const g=k=>p.find(x=>x.type===k).value;
  return `${g('year')}-${g('month')}-${g('day')}T${g('hour')==='24'?'00':g('hour')}:${g('minute')}`;
}
function parseLocalInput(val){ // "AAAA-MM-GGTHH:mm" (ora italiana per convenzione) -> Date UTC
  const [datePart,timePart]=String(val||'').split('T');if(!datePart||!timePart)return null;
  const [y,mo,d]=datePart.split('-').map(Number),[hh,mi]=timePart.split(':').map(Number);
  if(!y||!mo||!d||isNaN(hh)||isNaN(mi))return null;
  return romeLocalToUTC(y,mo,d,hh,mi);
}
function calEntry(g){if(!S.calendar)S.calendar={};return S.calendar[g]||(S.calendar[g]={photos:[],turni:[]})}
function turniOf(g){return((S.calendar&&S.calendar[g]&&S.calendar[g].turni)||[]).slice().sort((a,b)=>a.n-b.n)}
function activeLockTurno(){ // il turno (se c'è) che blocca ADESSO le formazioni per chi non è amministratore
  const now=Date.now();
  for(const t of turniOf(S.giornata)){if(!t.published&&now>=new Date(t.lockAt).getTime())return t}
  return null;
}
// Dopo «Chiudi giornata» le formazioni sono vuote; gli utenti le reinseriscono solo quando c'è la foto del calendario della nuova giornata
function turnoInCorso(){ // l'ultimo turno iniziato di cui mancano ancora i voti
  const now=Date.now();
  return turniOf(S.giornata).reduce((a,x)=>!x.published&&now>=new Date(x.lockAt).getTime()?Math.max(a,x.n):a,0);
}
function attesaCalendario(){const c=S.calendar&&S.calendar[S.giornata];return !(c&&(c.photos||[]).length)}
function lineupsLockedForUsers(){return attesaCalendario()||!!activeLockTurno()}
function turno1(){return turniOf(S.giornata).find(x=>x.n===1)}
// Chi non ha schierato nessuno quando inizia il turno 1 riceve dal database la formazione del turno 1
// della giornata precedente: resta bloccata per tutta la giornata.
function recuperata(t){const t1=turno1();return t.recuperata===S.giornata&&!!t1&&Date.now()>=new Date(t1.lockAt).getTime()}
// Chi ha già giocato si misura sulla formazione com'era all'ultimo blocco automatico (inizio di un turno):
// finché non ne scatta un altro si può spostare e riportare dov'era, anche passando dalla panchina.
function ultimoBlocco(){const now=Date.now();return turniOf(S.giornata).reduce((a,x)=>now>=new Date(x.lockAt).getTime()?Math.max(a,x.n):a,0)}
function riferimento(t){const b=ultimoBlocco(),r=t.rif;return b&&r&&r.g===S.giornata&&r.turno===b?r:t}
function fissaRiferimento(t){ // da chiamare prima di ogni modifica
  const b=ultimoBlocco();
  if(b&&riferimento(t)===t)t.rif={g:S.giornata,turno:b,starters:t.starters.slice(),bench:t.bench.slice(),captain:t.captain??0};
}
function eraCapitano(t,nome){const r=riferimento(t);return norm(r.starters[r.captain??0]||'')===norm(nome)}
function svuotaFormazioni(){S.teams.forEach(t=>{t.starters=t.starters.map(()=>'');t.bench=Array(Math.max(4,t.bench.length)).fill('');t.coach='';t.captain=0;t.rif=null;t.recuperata=null;t.recuperataDa=null})}
// Partita "che conta" per una squadra NBA nella giornata corrente, letta dal calendario:
// turno in cui gioca, se in casa o in trasferta, e contro chi. Una squadra può comparire più
// volte nella foto del calendario (es. per via di partite ravvicinate), ma ne conta solo una
// per giornata: quella con il logo a colori, le altre (sbiadite) vengono scartate in lettura.
// Abbinamenti incorporati nella pagina, "trasferta@casa" per turno. Stanno nel codice perché quelli
// scritti solo nei dati condivisi vengono sovrascritti dalla copia che ha il client dell'amministratore.
// Una foto letta dall'app ha comunque la precedenza, squadra per squadra.
const CAL_SEED={26:{data:'2026-12-29',turni:[
  'NOP@TOR CLE@BOS GSW@PHX MIN@DEN',
  'CHI@ATL LAC@IND ORL@CHA MIA@DAL SAS@MEM MIL@OKC BRK@POR PHI@SAC HOU@LAL',
  'NOP@DET WAS@TOR NYK@UTA']}};
function matchupsOf(g){
  const out={},seed=CAL_SEED[g],t1=turniOf(g).find(x=>x.n===1);
  if(seed&&(!t1||String(t1.lockAt).startsWith(seed.data)))seed.turni.forEach((riga,i)=>riga.split(' ').forEach(p=>{
    const [fuori,casa]=p.split('@');
    if(!out[fuori])out[fuori]={turno:i+1,home:false,opp:casa};
    if(!out[casa])out[casa]={turno:i+1,home:true,opp:fuori};
  }));
  Object.assign(out,S.calendar&&S.calendar[g]&&S.calendar[g].matchups);
  return Object.keys(out).length?out:null;
}
function fixTeamCodes(){ // sigla vecchia WHW -> WAS anche nei dati già salvati, non solo in quelli iniziali
  const fix=p=>{if(p&&String(p.t||'').trim().toUpperCase()==='WHW')p.t='WAS'};
  Object.values(S.rose||{}).forEach(l=>(l||[]).forEach(fix));
  if(S.lastTrade){(S.lastTrade.prevA||[]).forEach(fix);(S.lastTrade.prevB||[]).forEach(fix)}
}
function matchupOf(teamCode){
  const m=matchupsOf(S.giornata);
  const k=(teamCode||'').trim().toUpperCase();
  return (m&&k&&(m[k]||m[nbaCode(k)]))||null;
}
// Squadra a riposo: non ha partite nel calendario della giornata. Si dice solo se il calendario è
// completo (ogni turno ha le sue partite): con un turno ancora da inserire non lo si può sapere.
function aRiposo(teamCode){
  const m=matchupsOf(S.giornata),k=nbaCode(teamCode);
  if(!m||!k||k==='-'||m[k])return false;
  return turniOf(S.giornata).every(t=>Object.values(m).some(x=>x.turno===t.n));
}
function matchupText(teamCode){ // solo testo semplice, per le <option> delle select (niente HTML)
  const m=matchupOf(teamCode);
  return m?` · T${m.turno} ${m.home?'casa':'trasferta'} ${m.opp}`:aRiposo(teamCode)?' · squadra a riposo':'';
}
function matchupHtml(teamCode){ // badge colorato, per le card dei giocatori
  const m=matchupOf(teamCode);
  return m?`<div class="det">T${m.turno} ${m.home?'🏠':'✈️'} ${teamBadge(m.opp)}</div>`
    :aRiposo(teamCode)?'<div class="det">💤 Squadra a riposo</div>':'';
}
function ensureRosterFreeze(){
  // Dal momento in cui inizia il turno 1 di una giornata, la rosa schierabile (titolari + sesto
  // uomo + panchina) e l'allenatore restano fissi per tutta la giornata: da lì in poi si può solo
  // riordinare tra i giocatori già scelti, mai sostituirne uno con uno preso dal resto del roster.
  // Scrive solo il client dell'amministratore (è l'unico con permesso di scrittura su "league").
  if(!AUTH.isOwner)return;
  // online si aspetta di avere le formazioni inviate dagli altri utenti prima di "fotografarle"
  if(window.claude&&window.claude.use&&!FORM_READY)return;
  const g=S.giornata;
  const en=calEntry(g);
  const t1=turno1(),futuro=!!t1&&Date.now()<new Date(t1.lockAt).getTime();
  if(en.frozen){if(futuro){delete en.frozen;save()}return}
  if(!t1||futuro)return;
  // di norma la congela il database appena inizia il turno 1; questo è solo il paracadute se non lo fa
  if(Date.now()<new Date(t1.lockAt).getTime()+150000)return;
  en.frozen=S.teams.map(x=>({pool:[...x.starters,...x.bench],coach:x.coach}));
  save();
}
// I giocatori tra cui l'utente può riordinare: quelli fissati al turno 1. Se in formazione ce n'è uno
// che non era tra quelli, l'ha messo l'amministratore (lui può sempre): da lì vale la sua formazione.
// Finché la formazione è incompleta si tengono anche quelli fissati prima.
function rosaDopo(t,fissati){
  const ora=[...t.starters,...t.bench].filter(Boolean),piena=new Set(ora.map(norm)).size===t.starters.length+t.bench.length;
  return piena?ora:[...new Set([...fissati,...ora])];
}
function rosaScelta(i){
  const f=(calEntry(S.giornata).frozen||[])[i];if(!f)return null;
  const t=S.teams[i],fissati=new Set(f.pool.map(norm));
  const fuori=[...t.starters,...t.bench].some(n=>n&&!fissati.has(norm(n)));
  return fuori?new Set(rosaDopo(t,f.pool).map(norm)):fissati;
}
// quando l'amministratore corregge una formazione dopo il turno 1, si aggiorna anche l'elenco salvato
function riallinea(i){
  const en=calEntry(S.giornata),t=S.teams[i];
  if(AUTH.isOwner&&en.frozen&&en.frozen[i])en.frozen[i]={pool:rosaDopo(t,en.frozen[i].pool),coach:t.coach};
}
function renderRole(){
  const el=$('#rolebar');if(!el)return;
  if(!AUTH.ready){el.hidden=false;el.className='rolebar';el.textContent='Sincronizzazione…';return}
  if(REAL_IS_OWNER&&!AUTH.isOwner){el.hidden=false;el.className='rolebar preview';el.innerHTML='Stai provando l\'app come utente normale. <button id="exitPreview" style="padding:3px 10px;min-height:26px;margin-left:4px">Torna amministratore</button>';return}
  el.hidden=false;
  const esci=' <button id="esciBtn" style="padding:3px 12px;min-height:28px;margin-left:6px">Esci</button>';
  const mia=MY_TEAM!=null&&S.teams[MY_TEAM]?S.teams[MY_TEAM].name:'';
  if(AUTH.isOwner){el.className='rolebar';el.innerHTML='Amministratore'+(mia?' · '+esc(mia):'')+esci;return}
  if(AUTH.noData){el.className='rolebar ro';el.innerHTML="In attesa che l'amministratore avvii la sincronizzazione…"+esci;return}
  if(mia){el.className='rolebar';el.innerHTML=esc(mia)+': puoi cambiare solo la tua formazione.'+esci;return}
  el.className='rolebar ro';el.innerHTML='Sola lettura: non hai ancora una squadra.'+esci;
}
function applyReadOnlyUI(){
  const ro=AUTH.ready&&!AUTH.isOwner;
  document.body.classList.toggle('readonly',ro);
  if(!ro)return;
  document.querySelectorAll(MUT_SEL).forEach(el=>{if('disabled' in el)el.disabled=true});
  if(!canEditTeam(ui.team)||lineupsLockedForUsers()||recuperata(S.teams[ui.team]))document.querySelectorAll('#view [data-cap],#view [data-slot]').forEach(el=>{if('disabled' in el)el.disabled=true});
}
function clone(o){return JSON.parse(JSON.stringify(o))}
function load(){
  try{const r=localStorage.getItem(KEY);if(r){const s=JSON.parse(r);if(s&&s.teams&&s.teams.length===8)return s}}catch(e){}
  return fresh();
}
function fresh(){return {...clone(DATA.seed),rose:clone(DATA.rose),credits:clone(DATA.credits||{})}}
/* ---------- scambi fatti a giornata in corso ---------- */
// Chi viene scambiato quando la giornata è già aperta resta, per quella giornata, alla squadra che lo ha
// ceduto: nella nuova si schiera dalla successiva. La stessa regola è nel database (private.rosa_giornata).
// S.passaggi: [{id,g,ap,n,da,a,p}] — g giornata, ap se era aperta, p la scheda del giocatore
function giornataAperta(){const c=S.calendar&&S.calendar[S.giornata],t1=turno1();return!!(c&&(c.photos||[]).length)||!!(t1&&Date.now()>=new Date(t1.lockAt).getTime())}
function sospesi(){ // per giocatore: chi lo ha in questa giornata (da) e di chi è adesso (a)
  const netti=new Map(),g=S.giornata;
  (S.passaggi||[]).forEach(x=>{
    if(!(x.g>g||(x.g===g&&x.ap)))return;
    const k=norm(x.n),gia=netti.get(k);
    if(gia){gia.a=x.a;gia.p=x.p}else netti.set(k,{k,n:x.n,da:x.da,a:x.a,p:x.p});
  });
  netti.forEach((v,k)=>{if(v.da===v.a)netti.delete(k)}); // andato e tornato
  return netti;
}
function schedaDi(name){ // la scheda del giocatore, in qualunque rosa sia
  const k=norm(name);
  for(const l of Object.values(S.rose||{})){const p=(l||[]).find(x=>norm(x.n)===k);if(p)return p}
  return null;
}
function rosaGiornata(squadra){ // chi può stare in formazione nella giornata in corso
  const rosa=S.rose[squadra]||[],netti=sospesi();
  if(!netti.size)return rosa;
  const out=rosa.filter(p=>{const v=netti.get(norm(p.n));return!(v&&v.a===squadra)});
  netti.forEach(v=>{if(v.da===squadra&&!out.some(p=>norm(p.n)===v.k))out.push(schedaDi(v.n)||v.p)});
  return out;
}
function roleOf(name,teamName){
  const k=norm(name),trova=l=>(l||[]).find(p=>norm(p.n)===k);
  const hit=trova(rosaGiornata(teamName))||trova(S.rose[teamName]);
  return hit?hit.s:null;
}
function canonicalizeStarters(t){
  if(t.starters.some(n=>!n))return t.starters.slice(); // formazione da completare: ognuno resta dove l'hai messo
  // Riordina il quintetto: centro, ala, ala, guardia, guardia; il sesto resta libero (sesto uomo).
  const buckets={CENTRI:[],ALI:[],GUARDIE:[]};
  const other=[];
  t.starters.forEach(n=>{const r=roleOf(n,t.name);if(buckets[r])buckets[r].push(n);else other.push(n)});
  const res=[buckets.CENTRI.shift(),buckets.ALI.shift(),buckets.ALI.shift(),buckets.GUARDIE.shift(),buckets.GUARDIE.shift()];
  const rest=[...buckets.CENTRI,...buckets.ALI,...buckets.GUARDIE,...other];
  res.push(rest.shift());
  // quintetto irregolare (manca un ruolo): si lascia com'è, mai un giocatore ripetuto
  return res.slice(0,5).some(v=>v==null)?t.starters.slice():res;
}
function migrateTeam(t){
  const cap=t.captain??0,oldCapName=t.starters[cap];
  const ns=canonicalizeStarters(t);
  const idx=oldCapName?ns.findIndex(n=>norm(n)===norm(oldCapName)):cap;
  t.starters=ns;
  t.captain=(idx>=0&&idx!==5)?idx:0; // il sesto uomo (indice 5) non può essere capitano
}

/* ---------- spostamenti in formazione ---------- */
// La formazione che risulta mettendo `nome` nel posto campo:i; null se la mossa non è ammessa.
// membro = utente non amministratore: nessuno che abbia già giocato può salire (panca → campo → capitano).
function lineupMove(t,campo,i,nome,membro){
  const uguale=(a,b)=>norm(a)===norm(b),ha=(l,n)=>l.some(x=>uguale(x,n));
  const ruolo=n=>n?roleOf(n,t.name):null;
  const base=riferimento(t);
  if(campo==='starters'&&hasPlayed(nome)&&!ha(base.starters,nome)&&!ha(t.starters,nome))return null;
  const next={starters:t.starters.slice(),bench:t.bench.slice()},prima=next[campo][i];
  ['starters','bench'].forEach(k=>{const x=next[k].findIndex(n=>uguale(n,nome));if(x>=0)next[k][x]=prima});
  next[campo][i]=nome;
  // capitano: resta lui se è ancora fra i cinque, altrimenti lo diventa chi ha preso il suo posto
  const capIdx=t.captain??0,cap=t.starters[capIdx],dov=cap?next.starters.findIndex(n=>uguale(n,cap)):-1;
  const capNome=dov>=0&&dov<5?cap:next.starters[capIdx];
  next.starters=canonicalizeStarters({name:t.name,starters:next.starters});
  let c=capNome?next.starters.findIndex(n=>uguale(n,capNome)):capIdx;
  if(c===5){const j=next.starters.findIndex((n,x)=>x<5&&ruolo(n)===ruolo(capNome));if(j>=0){[next.starters[j],next.starters[5]]=[next.starters[5],next.starters[j]];c=j}}
  next.captain=c>=0&&c<5?c:0;
  // quintetto: almeno un centro, due ali e due guardie; riserve (sesto + panca): uno per ruolo.
  // Una formazione già irregolare si può ancora muovere, purché non peggiori.
  const serve={CENTRI:1,ALI:2,GUARDIE:2};
  const buchi=l=>Object.keys(serve).map(r=>Math.max(0,serve[r]-l.starters.filter(n=>ruolo(n)===r).length));
  const scoperti=l=>Object.keys(serve).map(r=>[l.starters[5],...l.bench].some(n=>ruolo(n)===r)?0:1);
  // in una formazione da completare i ruoli ancora mancanti non possono superare i posti liberi
  const liberi=[l=>l.starters.filter(n=>!n).length,l=>[l.starters[5],...l.bench].filter(n=>!n).length];
  const somma=v=>v.reduce((s,x)=>s+x,0);
  for(const [f,vuoti] of [[buchi,liberi[0]],[scoperti,liberi[1]]]){
    const a=f(t),b=f(next);
    if(somma(b)>vuoti(next)&&(somma(a)<=vuoti(t)||b.some((v,x)=>v>a[x])))return null;
  }
  const livello=(l,c,n)=>{const s=l.starters.findIndex(x=>uguale(x,n));return s>=0?(s===c?2:1):ha(l.bench,n)?.5:0};
  if(membro&&[...next.starters,...next.bench].some(n=>hasPlayed(n)&&livello(next,next.captain,n)>Math.max(livello(t,capIdx,n),livello(base,base.captain??0,n))))return null;
  return next;
}
function lineupChanges(t,next){return next.starters.join('|')!==t.starters.join('|')||next.bench.join('|')!==t.bench.join('|')}
function toastTotale(t,prima){const dopo=calcTeam(t,true).total;if(fmt(dopo)!==fmt(prima))toast(t.name+': totale parziale '+fmt(prima)+' → '+fmt(dopo))}

/* ---------- formazioni rapide (incolla dal forum) ---------- */
function editDist(a,b){
  const m=a.length,n=b.length;
  if(Math.abs(m-n)>2)return 99;
  const dp=Array.from({length:m+1},(_,i)=>[i,...Array(n).fill(0)]);
  for(let j=0;j<=n;j++)dp[0][j]=j;
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++)dp[i][j]=a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  return dp[m][n];
}
function matchRosterLine(line,roster){
  const captain=/\(C\)|\(CAPITANO\)|CAPITANO\b/i.test(line);
  const sixth=/\(SIXTH(?: MAN)?\)|\(6TH\)|\(6°\)|^6TH\.?\s|\b6TH\b/i.test(line);
  let s=line
    .replace(/\((?:C|CAPITANO)\)/ig,'')
    .replace(/\((?:SIXTH(?: MAN)?|6TH|6°)\)/ig,'')
    .replace(/^6TH\.?\s+/i,'')
    .replace(/\bCAPITANO\b/ig,'')
    .trim();
  const k=norm(s);
  if(k.length<3)return null;
  let hit=roster.find(p=>norm(p.n)===k);
  if(!hit&&k.length>=5)hit=roster.find(p=>{const pk=norm(p.n);return pk.length>=5&&(pk.includes(k)||k.includes(pk))});
  if(!hit&&k.length>=6){
    const maxD=k.length>=10?2:1;
    let best=null,bestD=99;
    roster.forEach(p=>{const pk=norm(p.n);if(pk.length<5)return;const d=editDist(k,pk);if(d<bestD){bestD=d;best=p}});
    if(best&&bestD<=maxD)hit=best;
  }
  if(!hit)return null;
  return{name:hit.n,role:hit.s,captain,sixth};
}
const LINEUP_JUNK=new Set(['panca','panchina','quintetto','startinglineup','startinglineups','fromthebench','headcoach','coach','all','sesto','sestouomo','titolari','riserve']);
const surnameOf=n=>surnameKey(n).split('|')[0];
function matchCoachName(raw,roster){
  const coaches=roster.filter(p=>p.s==='COACH');
  if(!coaches.length)return null;
  const k=norm(raw);
  if(!k)return null;
  let hit=coaches.find(p=>norm(p.n)===k);
  if(hit)return hit.n;
  const rawSur=surnameOf(raw);
  hit=coaches.find(p=>surnameOf(p.n)===rawSur);
  if(hit)return hit.n;
  hit=coaches.find(p=>{const pk=norm(p.n);return pk.length>=4&&(pk.includes(k)||k.includes(pk))});
  if(hit)return hit.n;
  hit=coaches.find(p=>{const ps=surnameOf(p.n);return ps.length>=3&&rawSur.length>=3&&(ps.includes(rawSur)||rawSur.includes(ps))});
  if(hit)return hit.n;
  if(rawSur.length>=4){
    const maxD=rawSur.length>=8?2:1;
    let best=null,bestD=99;
    coaches.forEach(p=>{const ps=surnameOf(p.n);if(ps.length<3)return;const d=editDist(rawSur,ps);if(d<bestD){bestD=d;best=p}});
    if(best&&bestD<=maxD)hit=best;
  }
  return hit?hit.n:null;
}
function parseSegment(seg,teamName){
  const roster=rosaGiornata(teamName);
  let coach=null;
  const matched=[];
  const warn=[];
  seg.forEach(l=>{
    if(!l)return;
    if(!coach){
      const cm=l.match(/^(?:head\s*coach|coach|all\.?)\s*[:.\-]?\s*(.+)$/i);
      if(cm){
        const raw=cm[1].trim();
        if(raw){
          const hit=matchCoachName(raw,roster);
          coach=hit||raw;
          if(!hit)warn.push('Allenatore "'+raw+'" non trovato in rosa: controllalo a mano.');
          return;
        }
      }
    }
    const hit=matchRosterLine(l,roster);
    if(hit)matched.push(hit);
    else{
      const marked=/\(C\)|\(CAPITANO\)|CAPITANO\b|\(SIXTH(?: MAN)?\)|\(6TH\)|\(6°\)|^6TH\.?\s|\b6TH\b/i.test(l);
      const clean=l.replace(/\((?:C|CAPITANO|SIXTH(?: MAN)?|6TH|6°)\)/ig,'').replace(/^6TH\.?\s+/i,'').trim();
      const titleCase=/^[A-ZÀ-Ý][a-zà-ÿ'`-]+(?:\s+[A-ZÀ-Ý][a-zà-ÿ'`.-]+){1,3}$/.test(clean);
      const allCaps=/^[A-ZÀ-Ý]+(?:[ '.-][A-ZÀ-Ý]+){1,3}$/.test(clean)&&!LINEUP_JUNK.has(norm(clean));
      if(marked)warn.push('"'+l+'" non è in rosa: controllalo a mano.');
      else if(titleCase||allCaps)warn.push('"'+l+'" sembra un giocatore ma non l\'ho trovato in rosa: controllalo a mano.');
    }
  });
  const sixth=matched.find(p=>p.sixth)||null;
  const captain=matched.find(p=>p.captain)||null;
  const rest=matched.filter(p=>p!==sixth);
  const firstFive=rest.slice(0,5);
  const pool=rest.slice(5);
  const cmpName=(a,b)=>surnameKey(a.name).localeCompare(surnameKey(b.name));
  const buckets={CENTRI:[],ALI:[],GUARDIE:[]};
  const other=[];
  firstFive.forEach(p=>{if(buckets[p.role])buckets[p.role].push(p);else other.push(p)});
  buckets.CENTRI.sort(cmpName);buckets.ALI.sort(cmpName);buckets.GUARDIE.sort(cmpName);
  const five=[buckets.CENTRI.shift(),buckets.ALI.shift(),buckets.ALI.shift(),buckets.GUARDIE.shift(),buckets.GUARDIE.shift()];
  const leftoverFive=[...buckets.CENTRI,...buckets.ALI,...buckets.GUARDIE,...other];
  for(let i=0;i<five.length;i++){if(!five[i]&&leftoverFive.length)five[i]=leftoverFive.shift()}
  let bench=[...pool,...leftoverFive];
  let sixthFinal=sixth;
  if(!sixthFinal&&bench.length){sixthFinal=bench.shift();warn.push('Sesto uomo non indicato chiaramente: ho messo '+sixthFinal.name+', verificalo.')}
  const ROLE_RANK={CENTRI:0,ALI:1,GUARDIE:2};
  bench=bench.slice().sort((a,b)=>(ROLE_RANK[a.role]??9)-(ROLE_RANK[b.role]??9)||cmpName(a,b));
  if(sixthFinal){
    const covered=new Set(bench.slice(0,4).map(p=>p.role));
    covered.add(sixthFinal.role);
    const ROLE_LABEL={CENTRI:'un centro',ALI:'un\'ala',GUARDIE:'una guardia'};
    const missing=['CENTRI','ALI','GUARDIE'].filter(r=>!covered.has(r));
    if(missing.length)warn.push('Tra sesto uomo e panchina manca '+missing.map(r=>ROLE_LABEL[r]).join(' e ')+': controlla la formazione.');
  }
  const score=five.filter(Boolean).length+(sixthFinal?1:0)+Math.min(bench.length,4)+(coach?1:0);
  const starters=[...five.map(p=>p?p.name:null),sixthFinal?sixthFinal.name:null];
  const capIdx=captain?starters.findIndex(n=>n===captain.name):-1;
  return{coach,starters,bench:bench.slice(0,4).map(p=>p.name),capIdx,score,warn};
}
function parseLineups(text){
  const txt=String(text).replace(/\r\n?/g,'\n');
  const lines=txt.split('\n').map(l=>l.trim());
  const teamNames=S.teams.map(t=>t.name);
  lines.forEach(l=>{
    const m=l.match(/^(.{2,40}?)\s+[eè]\s+([A-Za-zÀ-ÿ0-9_. ]{2,30})$/i);
    if(m){
      const uname=m[1].trim();
      const cand=teamNames.find(n=>n.toLowerCase()===m[2].trim().toLowerCase());
      if(cand){S.usernames=S.usernames||{};S.usernames[uname]=cand}
    }
  });
  const idxByName={};
  lines.forEach((l,i)=>{if(l&&Object.prototype.hasOwnProperty.call(S.usernames||{},l))(idxByName[l]=idxByName[l]||[]).push(i)});
  const allPositions=[];Object.values(idxByName).forEach(arr=>allPositions.push(...arr));allPositions.sort((a,b)=>a-b);
  const results=[];
  teamNames.forEach(team=>{
    const uname=Object.keys(S.usernames||{}).find(u=>S.usernames[u]===team);
    if(!uname){results.push({team,ok:false,issues:['Nessun utente collegato a questa squadra: aggiungi una riga "NomeUtente è '+team+'".']});return}
    const positions=idxByName[uname]||[];
    if(!positions.length){results.push({team,ok:false,issues:['Non ho trovato un post di '+uname+' nel testo.']});return}
    let best=null;
    positions.forEach(startIdx=>{
      const nextIdx=allPositions.find(p=>p>startIdx);
      const seg=lines.slice(startIdx+1,nextIdx!=null?nextIdx:lines.length);
      const parsed=parseSegment(seg,team);
      if(!best||parsed.score>best.score)best=parsed;
    });
    if(!best||best.score<5){results.push({team,ok:false,issues:['Formazione non riconosciuta nel post di '+uname+'.']});return}
    results.push({team,ok:true,...best});
  });
  return results;
}
function applyLineups(text){
  const results=parseLineups(text);
  const lines=[];
  results.forEach(r=>{
    if(!r.ok){lines.push(r.team+': '+r.issues.join(' '));return}
    const team=S.teams.find(t=>t.name===r.team);
    const issues=[];
    const labels=['Centro','Ala','Ala','Guardia','Guardia','Sesto uomo'];
    const oldCaptainName=team.starters[team.captain??0];
    const newStarters=team.starters.slice();
    r.starters.forEach((n,i)=>{if(n)newStarters[i]=n;else issues.push(labels[i]+(newStarters[i]?' non riconosciuto, lasciato il precedente':' non riconosciuto, lasciato vuoto'))});
    team.starters=newStarters;team.rif=null;team.recuperata=null;team.recuperataDa=null; // la formazione incollata dal forum vale come nuova
    {
      const used=new Set(newStarters.map(n=>norm(n)));
      const nb=[];
      (r.bench||[]).slice(0,4).forEach(n=>{if(n&&!used.has(norm(n))){nb.push(n);used.add(norm(n))}});
      const askedFull=(r.bench||[]).length>=4;
      if(nb.length<4){
        for(const n of (team.bench||[])){
          if(nb.length>=4)break;
          if(n&&!used.has(norm(n))){nb.push(n);used.add(norm(n))}
        }
      }
      if(nb.length<4)issues.push('panchina incompleta, alcuni slot non aggiornati');
      else if(!askedFull)issues.push('panchina incompleta, mantenuti alcuni nomi precedenti');
      while(nb.length<4)nb.push('');
      team.bench=nb;
    }
    if(r.coach)team.coach=r.coach;else issues.push('allenatore non riconosciuto'+(team.coach?', lasciato il precedente':''));
    if(r.capIdx>=0){
      team.captain=r.capIdx;
    }else{
      const keepIdx=newStarters.findIndex(n=>n&&norm(n)===norm(oldCaptainName));
      if(keepIdx>=0)team.captain=keepIdx;
      else issues.push('ERRORE: capitano non indicato nel testo e il precedente capitano non è più in formazione: verifica e imposta il capitano a mano.');
    }
    if(r.warn&&r.warn.length)issues.push(...r.warn);
    lines.push(r.team+(issues.length?': '+issues.join('; '):': aggiornata'));
  });
  return lines.join('\n');
}

/* ---------- injury report (incolla da CBS Sports) ---------- */
function splitCsvLine(l){
  const out=[];let cur='',q=false;
  for(let i=0;i<l.length;i++){
    const c=l[i];
    if(q){
      if(c==='"'){if(l[i+1]==='"'){cur+='"';i++}else q=false}
      else cur+=c;
    }else{
      if(c==='"')q=true;
      else if(c===','){out.push(cur);cur=''}
      else cur+=c;
    }
  }
  out.push(cur);
  return out.map(s=>s.trim());
}
function parseInjuries(text){
  const lines=String(text).replace(/\r\n?/g,'\n').split('\n').map(l=>l.trim()).filter(Boolean);
  const out=[];const warn=[];
  lines.forEach(l=>{
    const f=splitCsvLine(l);
    if(f.length<2)return;
    if(/^team$/i.test(f[0])&&/^player$/i.test(f[1]||''))return; // intestazione
    const [team,player,pos,updated,injury,status]=f;
    if(!team||!player){warn.push('Riga non riconosciuta: "'+l+'"');return}
    out.push({team,player,pos:pos||'',updated:updated||'',injury:injury||'',status:status||''});
  });
  return{list:out,warn};
}
let saveT;function save(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}pushState()},150)}
let pushBusy=false,pushAgain=false,lastFaPushed='';
async function pushState(){
  if(!AUTH.isOwner)return;
  if(typeof window.claude==='undefined'||!window.claude.use)return;
  if(pushBusy){pushAgain=true;return}
  pushBusy=true;
  try{
    const db=await claude.use('db');
    if(db){
      const {fa,...rest}=clone(S);
      await db.doc('league/state').set(rest);
      const pub={tot:fa?.tot||{},cur:fa?.cur||{},roles:fa?.roles||{},names:fa?.names||{},teams:fa?.teams||{},seen:fa?.seen||{}};
      const js=JSON.stringify(pub);
      if(js!==lastFaPushed){await db.doc('league/fa').set(pub);lastFaPushed=js}
    }
  }catch(e){}
  pushBusy=false;
  if(pushAgain){pushAgain=false;pushState()}
}
function toast(t){const el=$('#toast');el.textContent=t;el.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(()=>el.hidden=true,2600)}

/* ---------- voti in diretta: dati presi dai boxscore di «Partite» ---------- */
// Valgono solo per chi non è ancora in un boxscore salvato, nei turni iniziati (anche già pubblicati).
// In diretta servono solo a essere mostrati; alla chiusura di un turno o della giornata vengono salvati
// nel boxscore (vedi votiSalva) e da lì contano per classifica e blocchi.
const LV={giornata:0,giorni:new Map(),box:new Map(),stat:new Map(),coach:{},firma:'',timer:null,busy:false};
function lvValido(e){ // la partita di quella squadra non è ancora in un boxscore salvato
  if(!e||LV.giornata!==S.giornata||(S.gameResults||{})[e.sq])return false;
  return turniOf(S.giornata).some(x=>x.n===e.turno);
}
function lvGiocatore(name){const e=name?LV.stat.get(faKey(name)):null;return lvValido(e)?e:null}
function lvAllenatore(t){
  const code=abbrOf(t.coach,t.name),e=code?LV.coach[code]:null;
  return lvValido(e)?coachBonusFor(e.pts,e.opp):null;
}

/* ---------- motore di calcolo (stesse regole del foglio) ---------- */
let boxIdx=null;
function indexBox(){boxIdx=S.box.map(p=>({p,k:norm(p.n)}))}
function snapshotBox(){return{box:clone(S.box),gameResults:clone(S.gameResults||{}),coach:S.teams.map(t=>t.coachPts)}}
function restoreBoxSnapshot(u){S.box=u.box;S.gameResults=u.gameResults||{};indexBox();S.teams.forEach((t,i)=>t.coachPts=u.coach[i])}
function findPlayer(name){
  if(!boxIdx)indexBox();
  const k=norm(name);if(!k)return null;
  let h=boxIdx.find(x=>x.k===k);if(h)return h.p;
  h=boxIdx.find(x=>x.k.includes(k));if(h)return h.p;            // come "*nome*" di Excel
  if(k.length>=8){h=boxIdx.find(x=>x.k.length>=8&&k.includes(x.k));if(h)return h.p}
  return null;
}
// «Ha già giocato» = la partita che conta per la sua squadra è passata, sceso in campo o no:
// chi è rimasto fuori ha preso 0 e, come gli altri, non può più salire in quintetto né fare il capitano.
function squadraDi(name){ // sigla NBA del giocatore, presa dalle rose
  const k=norm(name);
  for(const l of Object.values(S.rose||{})){const p=(l||[]).find(x=>norm(x.n)===k);if(p)return String(p.t||'').trim().toUpperCase()}
  return '';
}
function hasPlayed(name){
  if(!name)return false;
  const p=findPlayer(name);
  if(p&&(!p.dnp||norm(p.n)===norm(name)))return true; // è in un boxscore salvato
  const s=squadraDi(name);
  if(!s)return false;
  const m=matchupOf(s);
  return !!(S.gameResults||{})[s]||!!(m&&m.turno<=ultimoBlocco()); // risultato salvato o turno iniziato
}
function calcPlayer(name,vivo){
  const p=findPlayer(name);
  if(!p){
    const e=vivo?lvGiocatore(name):null;
    if(!e)return{status:'missing',base:0};
    if(e.attesa)return{status:'missing',base:0,live:true,attesa:true,inCorso:true};
    if(e.dnp)return{status:'dnp',base:0,live:true};
    return{status:'ok',p:e.p,...scoreLine(e.p),live:true,inCorso:e.inCorso};
  }
  if(p.dnp)return{status:'dnp',base:0};
  return{status:'ok',p,...scoreLine(p)};
}
function scoreLine(p){
  const v={reb:p.reb*1.2,ast:p.ast*1.5,stl:p.stl*2,blk:p.blk*2,tov:p.tov*-1,pf:p.pf*-0.5,pts:p.pts};
  const foul=v.pf<-2.5?-5:0;
  const T=(v.pts>9.9)+(v.reb>11.9)+(v.ast>14.9)+(v.stl>14.9)+(v.blk>14.9);
  const bonus=T<2?0:T===2?5:T===3?10:50;
  const base=v.reb+v.ast+v.stl+v.blk+v.tov+v.pf+v.pts+foul+bonus;
  return{v,foul,bonus,T,base};
}
function calcTeam(t,vivo){
  const rows=[];
  const capIdx=t.captain??0;
  t.starters.forEach((n,i)=>{const c=calcPlayer(n,vivo);const isCap=i===capIdx;const m=isCap?2:1;rows.push({kind:isCap?'cap':'tit',name:n,mult:m,c,val:c.base*m})});
  let cp=Number(t.coachPts)||0,cc={status:'manual'};
  // l'allenatore in diretta conta solo a partita finita: il suo voto dipende dal risultato
  if(vivo&&(t.coachPts===''||t.coachPts==null)){const v=lvAllenatore(t);if(v!=null){cp=v;cc={status:'manual',live:true}}}
  rows.push({kind:'coach',name:t.coach,mult:1,c:cc,val:cp});
  t.bench.forEach(n=>{const c=calcPlayer(n,vivo);rows.push({kind:'ris',name:n,mult:.5,c,val:c.base*.5})});
  return{rows,total:rows.reduce((a,r)=>a+r.val,0)};
}
function dayResults(){
  const res=S.teams.map(t=>({name:t.name,...calcTeam(t)}));
  res.forEach(r=>{const rank=1+res.filter(o=>o.total>r.total+1e-9).length;r.rank=rank;r.lp=LP[rank-1]||0});
  return res;
}
function standingsList(){
  const L=S.teams.map(t=>({name:t.name,pts:Number(S.standings[t.name])||0}));
  L.forEach(r=>r.rank=1+L.filter(o=>o.pts>r.pts).length);
  return L.sort((a,b)=>b.pts-a.pts);
}

/* ---------- parser boxscore Basketball Reference ---------- */
function parseBox(text){
  const t=text.replace(/[",;]/g,' ').replace(/ /g,' ').replace(/Did Not Play|Did Not Dress|Not With Team|Player Suspended/gi,' DNP ');
  const tok=t.split(/\s+/).filter(Boolean);
  const isTime=s=>/^\d{1,3}:\d{2}$/.test(s), isInt=s=>/^\d+$/.test(s), isPct=s=>/^(1\.000|\.\d{3})$/.test(s), isDec=s=>/^-?\d+\.\d$/.test(s), isPM=s=>/^[+-]?\d+$/.test(s);
  const JUNK=/^(Starters|Reserves|Team|Totals|Basic|Advanced|Box|Score|Stats|MP|FG|FGA|FG%|3P|3PA|3P%|FT|FTA|FT%|ORB|DRB|TRB|AST|STL|BLK|TOV|PF|PTS|GmSc|\+\/-|TS%|eFG%|3PAr|FTr|ORB%|DRB%|TRB%|AST%|STL%|BLK%|TOV%|USG%|ORtg|DRtg|BPM|DNP|\(\d+-\d+\))$/;
  const looksNum=s=>/^[+-]?[\d.:]+%?$/.test(s);
  const out=[];let buf=[];
  const nameFrom=b=>{const n=[];for(let k=b.length-1;k>=0;k--){if(looksNum(b[k])||JUNK.test(b[k]))break;n.unshift(b[k])}return n.join(' ')};
  for(let i=0;i<tok.length;i++){
    const w=tok[i];
    if(w==='DNP'){const n=nameFrom(buf);buf=[];if(n)out.push({n,dnp:1});continue}
    if(isTime(w)){
      const n=nameFrom(buf);buf=[];
      let j=i+1;const ints=[];
      const need=()=>{if(j<tok.length&&isInt(tok[j]))return +tok[j++];return null};
      const pct=()=>{if(j<tok.length&&isPct(tok[j]))j++};
      let ok=true;const g=[];
      for(const step of ['i','i','p','i','i','p','i','i','p','i','i','i','i','i','i','i','i','i']){
        if(step==='p'){pct();continue}
        const v=need();if(v===null){ok=false;break}g.push(v);
      }
      if(!ok||!n)continue;
      // g: fg fga 3p 3pa ft fta orb drb trb ast stl blk tov pf pts (15)
      if(g.length<15)continue;
      if(j<tok.length&&isDec(tok[j]))j++;
      if(j<tok.length&&isPM(tok[j]))j++;
      out.push({n,mp:w,reb:g[8],ast:g[9],stl:g[10],blk:g[11],tov:g[12],pf:g[13],pts:g[14]});
      i=j-1;continue;
    }
    buf.push(w);
    if(buf.length>60)buf=buf.slice(-30);
  }
  return out;
}
function addFromText(txt){
  const list=parseBox(txt);
  if(!list.length){ui.msg='Non ho riconosciuto nessun giocatore. Copia tutta la pagina della partita o la tabella con le statistiche.';return false}
  S.boxUndo=snapshotBox();
  faSnapshot();faTrack(list,boxDate(txt));
  const before=S.box.length,add=mergeBox(list,false);
  const cambi=faBoxTeams(txt,boxDate(txt));
  const games=mergeGames(parseGames(txt));
  if(games)applyAutoCoach();
  const gmsg=(games?` Punti allenatori calcolati per ${games*2} squadre NBA.`:'')+(cambi.length?` Cambio squadra: ${cambi.join(', ')}.`:'');
  ui.msg=(add?`Aggiunti ${add} giocatori. Totale ${nPlayers().a}.`:`Questa partita era già caricata (${list.length} giocatori già presenti).`)+gmsg;
  save();return true;
}
function mergeBox(list,replace){
  // un boxscore caricato a mano vale più dei voti salvati dalle partite: li sostituisce
  const aMano=new Set(list.filter(p=>!p.espn).map(p=>faKey(p.n)));
  const base=replace?[]:S.box.filter(p=>!(p.espn&&aMano.has(faKey(p.n))));
  const seen=new Set(base.map(p=>norm(p.n)));
  let added=0;
  list.forEach(p=>{const k=norm(p.n);if(!seen.has(k)){seen.add(k);base.push(p);added++}});
  S.box=base;indexBox();return added;
}

/* ---------- punti allenatori (automatico dal boxscore) ---------- */
function parseGames(text){
  const t=text.replace(/[",;]/g,' ').replace(/ /g,' ').replace(/Did Not Play|Did Not Dress|Not With Team|Player Suspended/gi,' DNP ');
  const tok=t.split(/\s+/).filter(Boolean);
  const isTime=s=>/^\d{1,3}:\d{2}$/.test(s), isInt=s=>/^\d+$/.test(s), isPct=s=>/^(1\.000|\.\d{3})$/.test(s), isDec=s=>/^-?\d+\.\d$/.test(s), isPM=s=>/^[+-]?\d+$/.test(s);
  const JUNK=/^(Starters|Reserves|Team|Totals|Basic|Advanced|Box|Score|Stats|MP|FG|FGA|FG%|3P|3PA|3P%|FT|FTA|FT%|ORB|DRB|TRB|AST|STL|BLK|TOV|PF|PTS|GmSc|\+\/-|TS%|eFG%|3PAr|FTr|ORB%|DRB%|TRB%|AST%|STL%|BLK%|TOV%|USG%|ORtg|DRtg|BPM|DNP|\(\d+-\d+\))$/;
  const looksNum=s=>/^[+-]?[\d.:]+%?$/.test(s);
  const STEPS=['i','i','p','i','i','p','i','i','p','i','i','i','i','i','i','i','i','i'];
  const blocks=[];let cur={players:[],pts:null};
  let buf=[];
  const nameFrom=b=>{const n=[];for(let k=b.length-1;k>=0;k--){if(looksNum(b[k])||JUNK.test(b[k]))break;n.unshift(b[k])}return n.join(' ')};
  for(let i=0;i<tok.length;i++){
    const w=tok[i];
    if(/^team$/i.test(w)&&/^totals$/i.test(tok[i+1]||'')){
      buf=[];
      let j=i+2;
      const need=()=>{if(j<tok.length&&isInt(tok[j]))return +tok[j++];return null};
      const pct=()=>{if(j<tok.length&&isPct(tok[j]))j++};
      const mp=need();
      if(mp!==null){
        let ok=true;const g=[];
        for(const step of STEPS){if(step==='p'){pct();continue}const v=need();if(v===null){ok=false;break}g.push(v)}
        if(ok&&g.length>=15){cur.pts=g[14];if(j<tok.length&&isDec(tok[j]))j++;if(j<tok.length&&isPM(tok[j]))j++}
      }
      i=j-1;
      blocks.push(cur);cur={players:[],pts:null};
      continue;
    }
    if(w==='DNP'){const n=nameFrom(buf);buf=[];if(n)cur.players.push(n);continue}
    if(isTime(w)){
      const n=nameFrom(buf);buf=[];
      let j=i+1;
      const need=()=>{if(j<tok.length&&isInt(tok[j]))return +tok[j++];return null};
      const pct=()=>{if(j<tok.length&&isPct(tok[j]))j++};
      let ok=true;const g=[];
      for(const step of STEPS){if(step==='p'){pct();continue}const v=need();if(v===null){ok=false;break}g.push(v)}
      if(ok&&n&&g.length>=15){
        if(j<tok.length&&isDec(tok[j]))j++;
        if(j<tok.length&&isPM(tok[j]))j++;
        cur.players.push(n);
        i=j-1;
      }
      continue;
    }
    buf.push(w);
    if(buf.length>60)buf=buf.slice(-30);
  }
  if(cur.players.length||cur.pts!=null)blocks.push(cur);
  return blocks.filter(b=>b.players.length);
}
function mergeGames(blocks){
  const valid=blocks.filter(b=>b.pts!=null);
  if(valid.length<2)return 0;
  const idx=[];
  Object.values(S.rose).forEach(list=>(list||[]).forEach(p=>{if(p.t)idx.push({k:norm(p.n),t:String(p.t).trim().toUpperCase()})}));
  const identify=block=>{
    const counts={};
    block.players.forEach(name=>{
      const k=norm(name);
      const hit=idx.find(x=>x.k===k);
      if(hit)counts[hit.t]=(counts[hit.t]||0)+1;
    });
    let best=null,bestN=0;
    Object.entries(counts).forEach(([tm,n])=>{if(n>bestN){bestN=n;best=tm}});
    return bestN>0?best:null;
  };
  let games=0;
  S.gameResults=S.gameResults||{};
  for(let i=0;i+1<valid.length;i+=2){
    const a=valid[i],b=valid[i+1];
    const ta=identify(a),tb=identify(b);
    if(!ta||!tb||ta===tb)continue;
    S.gameResults[ta]={pts:a.pts,opp:b.pts,oppTeam:tb};
    S.gameResults[tb]={pts:b.pts,opp:a.pts,oppTeam:ta};
    games++;
  }
  return games;
}
function marginBonus(win,margin){
  const bands=win?[[1,5,5],[6,10,8],[11,19,15],[20,29,20],[30,Infinity,30]]:[[1,5,-3],[6,10,-5],[11,19,-10],[20,29,-15],[30,Infinity,-20]];
  const b=bands.find(([lo,hi])=>margin>=lo&&margin<=hi);
  return b?b[2]:0;
}
function coachBonusFor(own,opp){
  if(own==null||opp==null)return null;
  const win=own>opp;
  const margin=Math.abs(own-opp);
  let total=marginBonus(win,margin);
  total+=own>=100?3:-5;
  total+=opp<100?7:-3;
  return total;
}
function abbrOf(name,teamName){
  const list=rosaGiornata(teamName);
  const k=norm(name);
  const hit=list.find(p=>norm(p.n)===k);
  return hit&&hit.t?String(hit.t).trim().toUpperCase():null;
}
function applyAutoCoach(){
  S.teams.forEach(t=>{
    const abbr=abbrOf(t.coach,t.name);
    if(!abbr)return;
    const res=(S.gameResults||{})[abbr];
    if(!res)return;
    const v=coachBonusFor(res.pts,res.opp);
    if(v!=null)t.coachPts=v;
  });
}

/* ---------- svincolati: statistiche, valore e schermata ---------- */
const FA_ROLES={C:'CENTRI',A:'ALI',G:'GUARDIE'};
const FA_ROLE_LABEL={CENTRI:'Centro',ALI:'Ala',GUARDIE:'Guardia'};
// stesso giocatore scritto in due modi (listone Dunkest e Basketball Reference)
const FA_ALIAS={nicolasclaxton:'nicclaxton',gregoryjackson:'ggjackson',carltoncarrington:'bubcarrington',nahshonhyland:'boneshyland',tobiaslawal:'tobilawal',ronaldholland:'ronholland'};
function faKey(name){const k=norm(String(name).trim().replace(/\s+(jr|sr|ii|iii|iv|v)\.?$/i,''));return FA_ALIAS[k]||k}
function faState(s){
  const f=s.fa&&typeof s.fa==='object'?s.fa:(s.fa={});
  f.tot=f.tot||{};f.cur=f.cur||{};f.roles=f.roles||{};f.names=f.names||{};f.teams=f.teams||{};f.seen=f.seen||{};
  return f;
}
function faHash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function r2(x){return Math.round(x*100)/100}
function boxDate(s){
  s=String(s||'');
  let m=s.match(/(20\d\d)-(\d\d)-(\d\d)/);if(m)return m[0];
  m=s.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2}),?\s+(20\d\d)\b/i);
  if(!m)return'';
  const mese='janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(m[1].toLowerCase())/3+1;
  return m[3]+'-'+String(mese).padStart(2,'0')+'-'+m[2].padStart(2,'0');
}
let faBaseKeys=null;
function faBaseMap(){return faBaseKeys||(faBaseKeys=new Map(FA_BASE.map(r=>[faKey(r[0]),r])))}
// ogni riga di boxscore importata aggiorna partite e media di quel giocatore
function faTrack(list,date){
  if(date&&date<=FA_CUTOFF)return; // partita già compresa nei dati di partenza
  const f=faState(S),visti=new Set();
  list.forEach(p=>{
    if(p.dnp)return;
    const k=faKey(p.n);if(!k||visti.has(k))return; // in una stessa pagina o file un giocatore ha una sola partita
    visti.add(k);
    // i voti salvati dalle partite hanno un'impronta senza minuti (lì sono arrotondati): così la stessa
    // partita ricaricata a mano non conta due volte
    const numeri=faHash([p.pts,p.reb,p.ast,p.stl,p.blk,p.tov,p.pf].join(','));
    const h=p.espn?'e:'+(date||'')+':'+numeri:faHash([p.mp,p.pts,p.reb,p.ast,p.stl,p.blk,p.tov,p.pf].join(','));
    const stessa=x=>!p.espn&&x.startsWith('e:')&&x.endsWith(':'+numeri)&&(!date||x==='e:'+date+':'+numeri);
    if(f.undo&&f.undo[k]&&(f.undo[k][h]!==undefined||Object.keys(f.undo[k]).some(stessa)))return; // giornata appena chiusa ricaricata
    if(f.cur[k])Object.keys(f.cur[k]).filter(stessa).forEach(x=>delete f.cur[k][x]);
    (f.cur[k]||(f.cur[k]={}))[h]=r2(scoreLine(p).base);
    if(!faBaseMap().has(k))f.names[k]=p.n;
  });
}
function faSnapshot(){const f=faState(S);f.boxUndo=clone(f.cur)}
function faRestore(){const f=faState(S);if(f.boxUndo){f.cur=f.boxUndo;delete f.boxUndo}}
function faSum(o){return Object.values(o).reduce((a,b)=>a+b,0)}
function faClose(){
  const f=faState(S);
  for(const k in f.cur){const t=f.tot[k]||[0,0];f.tot[k]=[t[0]+Object.keys(f.cur[k]).length,r2(t[1]+faSum(f.cur[k]))]}
  f.undo=f.cur;f.cur={};delete f.boxUndo;
}
function faReopen(){
  const f=faState(S),u=f.undo;if(!u)return;
  for(const k in u){
    const t=f.tot[k];
    if(t){const g=t[0]-Object.keys(u[k]).length;if(g>0)f.tot[k]=[g,r2(t[1]-faSum(u[k]))];else delete f.tot[k]}
    f.cur[k]=Object.assign({},u[k],f.cur[k]);
  }
  delete f.undo;delete f.boxUndo;
}
/* ---------- dati NBA della notte e cambi di squadra ---------- */
// li scrive nel database l'attività programmata di ogni mattina (league/nba1.., league/mosse)
let NBA_LIVE=new Map(),NBA_MOVES=new Map();
const NBA_NICK={hawks:'ATL',celtics:'BOS',nets:'BRK',hornets:'CHA',bulls:'CHI',cavaliers:'CLE',mavericks:'DAL',nuggets:'DEN',pistons:'DET',warriors:'GSW',rockets:'HOU',pacers:'IND',clippers:'LAC',lakers:'LAL',grizzlies:'MEM',heat:'MIA',bucks:'MIL',timberwolves:'MIN',pelicans:'NOP',knicks:'NYK',thunder:'OKC',magic:'ORL','76ers':'PHI',sixers:'PHI',suns:'PHX',blazers:'POR',trailblazers:'POR',kings:'SAC',spurs:'SAS',raptors:'TOR',jazz:'UTA',wizards:'WAS'};
const NBA_CODES=new Set(Object.values(NBA_NICK));
function nbaCode(x){
  x=String(x||'').trim();if(x==='-')return'-';
  const u=x.toUpperCase(),c={BKN:'BRK',CHO:'CHA',PHO:'PHX'}[u]||u;
  return NBA_CODES.has(c)?c:NBA_NICK[x.toLowerCase().split(/\s+/).pop()]||'';
}
function faPge(l,k){if(l<=0)return 0;let t=Math.exp(-l),s=t;for(let i=1;i<k;i++){t*=l/i;s+=t}return Math.max(0,1-s)}
// media fantapunti dai totali di stagione, stesso calcolo dei dati di partenza (doppie doppie e falli stimati)
function faSeasonAvg(s){
  const m=k=>s[k]/s.g,pts=m('pts'),trb=m('trb'),ast=m('ast'),stl=m('stl'),blk=m('blk'),pf=m('pf');
  let d=[1];
  [faPge(pts,10),faPge(trb,10),faPge(ast,10),faPge(stl,8),faPge(blk,8)].forEach(q=>{
    const n=new Array(d.length+1).fill(0);d.forEach((v,i)=>{n[i]+=v*(1-q);n[i+1]+=v*q});d=n});
  return trb*1.2+ast*1.5+stl*2+blk*2-m('tov')-pf*.5+pts+5*d[2]+10*d[3]+50*(d[4]+d[5])-5*faPge(pf,6);
}
// una riga di statistiche: le 21 colonne nell'ordine della tabella
// Rk|Giocatore|Età|Squadra|Ruolo|G|GS|MP|FG|FGA|3P|FT|ORB|DRB|TRB|AST|STL|BLK|TOV|PF|PTS
// oppure le 16 della prima lettura: Rk|Giocatore|Squadra|PTS|G|FG|3P|FT|ORB|DRB|TRB|AST|STL|BLK|TOV|PF
function nbaRow(line){
  const a=line.split('|').map(x=>x.trim()),lunga=a.length===21;
  if(!lunga&&a.length!==16)return null;
  if((lunga?[a[2],...a.slice(5)]:a.slice(3)).some(x=>!/^\d+$/.test(x)))return null;
  let g,gs=0,mp=0,fg,fga=999999,tp,ft,orb,drb,trb,ast,stl,blk,tov,pf,pts;
  if(lunga)[g,gs,mp,fg,fga,tp,ft,orb,drb,trb,ast,stl,blk,tov,pf,pts]=a.slice(5).map(Number);
  else[pts,g,fg,tp,ft,orb,drb,trb,ast,stl,blk,tov,pf]=a.slice(3).map(Number);
  if(g<1||g>82||gs>g||mp>g*55||fg>fga||tp>fg||pts!==2*fg+tp+ft||trb!==orb+drb)return null;
  return{n:a[1],sq:a[lunga?3:2],st:{g,pts,trb,ast,stl,blk,tov,pf}};
}
// le righe che non tornano si scartano
function nbaParse(docs){
  const letture=new Map(); // ora di lettura -> giocatori (le righe di uno stesso giocatore possono stare in due blocchi)
  docs.forEach(d=>{
    if(!d||typeof d.rows!=='string')return;
    const at=Date.parse(d.at)||0;
    let per=letture.get(at);if(!per)letture.set(at,per=new Map());
    d.rows.split('\n').forEach(line=>{
      const r=nbaRow(line),k=r&&faKey(r.n);if(!k)return;
      const e=per.get(k)||{n:r.n,tot:null,sq:[]},st=r.st;per.set(k,e);
      if(/^(\dTM|TOT)$/i.test(r.sq)){e.tot=st;return}
      const t=nbaCode(r.sq);if(!t||t==='-')return;
      const gia=e.sq.find(x=>x[0]===t);if(gia)gia[1]=st;else e.sq.push([t,st]);
    });
  });
  const best=new Map();
  [...letture].sort((a,b)=>a[0]-b[0]).forEach(([at,per])=>{ // la più recente sovrascrive
    const fino=at?new Date(at-32*36e5).toISOString().slice(0,10):''; // ultima notte NBA compresa
    const giorni=Math.max(0,Math.round((Date.parse(fino||FA_CUTOFF)-Date.parse(FA_CUTOFF))/864e5));
    per.forEach((e,k)=>{
      if(!e.sq.length)return;
      // chi ha cambiato squadra: totale di stagione, o la somma delle squadre se il totale manca
      const st=e.tot||e.sq.map(x=>x[1]).reduce((a,b)=>{const o={};for(const f in a)o[f]=a[f]+b[f];return o});
      const t=e.sq[e.sq.length-1][0];
      // partite impossibili (meno di quelle di partenza, o più di quante se ne giochino da allora): letto male, si ignora
      const b=faBaseMap().get(k),bg=b?b[3]:0;
      if(st.g<bg||st.g>bg+Math.min(giorni,Math.ceil(giorni*2/3)+1)||e.sq.some(x=>x[1].g>st.g))return;
      best.set(k,{n:e.n,g:st.g,avg:faSeasonAvg(st),t,fino,prima:new Set(e.sq.map(x=>x[0]).filter(x=>x!==t)),sq:e.sq.map(x=>[x[0],x[1].g])});
    });
  });
  return best;
}
// mercato NBA: righe AAAA-MM-GG|Giocatore|Squadra ('-' = tagliato)
function nbaParseMoves(d){
  const m=new Map();
  String(d&&d.rows||'').split('\n').forEach(line=>{
    const [dt,n,tm]=line.split('|').map(x=>x.trim()),t=nbaCode(tm);
    if(!/^20\d\d-\d\d-\d\d$/.test(dt)||dt<=FA_CUTOFF||!n||!t)return;
    const k=faKey(n),old=m.get(k);
    if(!old||dt>old[1]||(dt===old[1]&&t!=='-'))m.set(k,[t,dt]);
  });
  return m;
}
// squadra NBA di oggi: l'ultima notizia datata (boxscore o mercato), poi le statistiche se ha giocato, poi quella di partenza.
// In rosa il tagliato resta all'ultima squadra (regola della lega), quindi lì il '-' non conta.
function faTeam(k,base,baseG,inRosa){
  const rec=NBA_LIVE.get(k);
  let ev=null;
  [NBA_MOVES.get(k),faState(S).teams[k]].forEach(c=>{
    if(!c||(inRosa&&c[0]==='-'))return;
    if(rec&&c[1]<=rec.fino&&rec.prima.has(c[0]))return; // squadra di prima, notizia superata
    if(!ev||c[1]>=ev[1])ev=c;
  });
  if(ev)return ev[0];
  // dalle sole statistiche si cambia squadra solo se risulta aver giocato anche per quella di prima (o non ne aveva)
  return rec&&rec.g>baseG&&(!base||base==='-'||rec.t===base||rec.prima.has(base))?rec.t:base;
}
function faRosaPlayers(){
  const m=new Map();
  Object.values(S.rose).forEach(l=>(l||[]).forEach(p=>{if(p.s!=='COACH'&&p.n)m.set(faKey(p.n),p)}));
  return m;
}
// porta nelle rose la squadra NBA nuova (una volta per cambio: una correzione a mano resta)
function faSyncRose(){
  const f=faState(S),base=faBaseMap(),cambi=[];
  faRosaPlayers().forEach((p,k)=>{
    const b=base.get(k),bt=b&&b[1]!=='-'?b[1]:'';
    const t=faTeam(k,bt,b?b[3]:0,true),visto=f.seen[k]??bt;
    if(!t||t===visto)return;
    f.seen[k]=t;
    if(p.t!==t){cambi.push(p.n+' → '+t);p.t=t}
  });
  return cambi;
}
// cambio squadra dai boxscore: ogni blocco è una squadra sola, chi risulta di un'altra l'ha cambiata
function faBoxTeams(text,date){
  if(date&&date<=FA_CUTOFF)return[];
  const f=faState(S),base=faBaseMap(),rosa=faRosaPlayers(),cambi=[];
  const ora=k=>{const p=rosa.get(k);if(p&&p.t)return String(p.t).trim().toUpperCase();const b=base.get(k);return faTeam(k,b?b[1]:'',b?b[3]:0)};
  parseGames(text).forEach(bl=>{
    if(bl.pts==null)return;
    const conta={};let noti=0;
    bl.players.forEach(n=>{const t=ora(faKey(n));if(t&&t!=='-'){conta[t]=(conta[t]||0)+1;noti++}});
    const [sq,quanti]=Object.entries(conta).sort((a,b)=>b[1]-a[1])[0]||[];
    if(!sq||quanti<5||quanti<noti*.6)return;
    bl.players.forEach(n=>{
      const k=faKey(n),t=ora(k),rec=NBA_LIVE.get(k),p=rosa.get(k);
      if(!k||t===sq)return;
      if(rec&&rec.prima.has(sq)&&(!date||date<=rec.fino))return; // boxscore vecchio
      if(!date&&t==='-')return;
      const d=date||new Date().toISOString().slice(0,10);
      if(f.teams[k]&&f.teams[k][1]>d)return;
      f.teams[k]=[sq,d];
      if(faTeam(k,sq,0,!!p)!==sq)return; // c'è una notizia più recente
      if(p){p.t=sq;f.seen[k]=sq}
      if(t)cambi.push(n+' → '+sq);
    });
  });
  return cambi;
}
function nbaApply(){
  const cambi=faSyncRose();
  if(cambi.length&&AUTH.isOwner){save();toast('Cambio squadra: '+cambi.join(', '))}
  if(cambi.length||ui.tab==='svincolati')render();
}
async function faExport(){
  const testo=x=>'"'+String(x).replace(/"/g,'""')+'"';
  const righe=faList().map(e=>[testo(e.n),e.t,e.r?FA_ROLE_LABEL[e.r]:'',e.g,e.giocate,e.g?e.avg.toFixed(1).replace('.',','):'',e.val].join(';'));
  const data='\ufeffGiocatore;Squadra;Ruolo;Gare giocate;Gare squadra;Media;Valore\r\n'+righe.join('\r\n')+'\r\n';
  const filename='svincolati-'+new Date().toISOString().slice(0,10)+'.csv';
  try{
    const d=window.claude&&await window.claude.use('downloads');
    if(d){await d.save({filename,data});return}
  }catch(e){if(e&&e.code==='declined')return}
  toast('Download non riuscito: riprova dalla pagina aperta nel browser');
}
// tutti i giocatori NBA con valore, poi si tolgono quelli in rosa
function faList(){
  const f=faState(S),m=new Map();
  faBaseMap().forEach(([n,t,r,g,avg],k)=>m.set(k,{k,n,t:'',bt:t,bg:g,base:FA_ROLES[r]||'',g,sum:avg*g}));
  const nuovo=(k,n)=>{let e=m.get(k);if(!e){e={k,n,t:'',bt:'',bg:0,base:'',g:0,sum:0};m.set(k,e)}return e};
  const add=(k,g,sum)=>{const e=nuovo(k,f.names[k]||k);e.g+=g;e.sum+=sum;e.nuove=(e.nuove||0)+g};
  for(const k in f.tot)add(k,f.tot[k][0],f.tot[k][1]);
  for(const k in f.cur)add(k,Object.keys(f.cur[k]).length,faSum(f.cur[k]));
  // statistiche della notte: contano se ha giocato dopo i dati di partenza (e almeno quanto dicono i boxscore)
  NBA_LIVE.forEach((rec,k)=>{const e=nuovo(k,rec.n);if(rec.g>=e.g){e.live=true;if(rec.g>e.bg){e.g=rec.g;e.sum=rec.avg*rec.g}}});
  const all=[...m.values()];
  all.forEach(e=>{e.t=faTeam(e.k,e.bt,e.bg)});
  // partite giocate da ogni squadra NBA = il suo giocatore piu' presente
  const notte={},prima={},dopo={};
  NBA_LIVE.forEach(rec=>rec.sq.forEach(([t,g])=>{notte[t]=Math.max(notte[t]||0,g)}));
  all.forEach(e=>{if(!e.live&&e.t&&e.t!=='-'){prima[e.t]=Math.max(prima[e.t]||0,e.g-(e.nuove||0));dopo[e.t]=Math.max(dopo[e.t]||0,e.nuove||0)}});
  const partite=t=>Math.max(notte[t]||0,(prima[t]||0)+(dopo[t]||0));
  const tutte=Object.keys({...notte,...prima}).reduce((a,t)=>Math.max(a,partite(t)),1);
  // VALORE = fantapunti veri a partita della squadra: media x quota di partite giocate (minimo 1)
  all.forEach(e=>{
    e.avg=e.g?e.sum/e.g:0;
    e.giocate=Math.max(e.g,partite(e.t)||tutte);
    e.score=Math.max(0,e.avg)*e.g/e.giocate;
    e.val=Math.max(1,Math.round(e.score));
    e.r=f.roles[e.k]!==undefined?f.roles[e.k]:e.base;
  });
  const inRosa=faRosaPlayers();
  return all.filter(e=>!inRosa.has(e.k)&&e.t!=='-').sort((a,b)=>b.score-a.score||b.avg-a.avg||a.n.localeCompare(b.n));
}
function faFiltered(all){
  const q=norm(ui.faFilter||''),r=ui.faRole||'';
  return all.filter(e=>(!q||norm(e.n).includes(q)||norm(e.t).includes(q))&&(!r||(r==='none'?!e.r:e.r===r)));
}
function faRowsHtml(list){
  if(!list.length)return'<p class="sub">Nessun giocatore trovato.</p>';
  const opts=[['','Ruolo?'],['CENTRI','Centro'],['ALI','Ala'],['GUARDIE','Guardia']];
  return'<div class="list">'+list.map(e=>{
    const ruolo=AUTH.isOwner
      ?`<select class="${e.r?'':'todo'}" data-fapos="${esc(e.k)}" aria-label="Ruolo di ${esc(e.n)}">${opts.map(([v,l])=>`<option value="${v}"${v===e.r?' selected':''}>${l}</option>`).join('')}</select>`
      :`<span class="badge${e.r?'':' b'}">${e.r?FA_ROLE_LABEL[e.r]:'Ruolo da assegnare'}</span>`;
    return`<div class="li fa">${teamBadge(e.t)}<div style="min-width:0"><div class="nm">${esc(e.n)}${croce(e.n)}</div><div class="fa-meta det">${ruolo}<span>${e.g}/${e.giocate} gare · media ${e.g?e.avg.toFixed(1).replace('.',','):'—'}</span></div></div><div class="fa-val"><div class="num">${e.val}</div><div class="det">valore</div></div></div>`;
  }).join('')+'</div>';
}
function viewSvincolati(){
  const all=faList(),senza=all.filter(e=>!e.r).length;
  const chips=[['','Tutti'],['CENTRI','Centri'],['ALI','Ali'],['GUARDIE','Guardie'],['none',`Senza ruolo (${senza})`]];
  return`<section class="card"><div class="row"><h2 class="grow">Svincolati (${all.length})</h2><button id="faDl">Scarica lista</button></div>
    <input id="faFilter" placeholder="Cerca giocatore o squadra…" aria-label="Cerca tra gli svincolati" value="${esc(ui.faFilter||'')}" style="margin:10px 0 8px">
    <div class="chips fa-chips">${chips.map(([v,l])=>`<button class="chip" data-farole="${v}" aria-pressed="${(ui.faRole||'')===v}">${l}</button>`).join('')}</div>
    <div id="faList">${faRowsHtml(faFiltered(all))}</div>
  </section>`;
}

/* ---------- viste ---------- */
const TABS=[['rose','Rose'],['svincolati','Svincolati'],['calendario','Calendario'],['squadre','Formazioni'],['voti','Voti'],['classifica','Classifica'],['infortuni','Infortuni'],['news','News'],['penalita','Penalità'],['partite','Partite'],['giornata','Giornata'],['scambi','Scambi'],['altro','Dati']];
function renderNav(){
  const tabs=AUTH.isOwner?TABS:TABS.filter(([k])=>!SOLO_ADMIN.includes(k));
  const nSc=inAttesaPerMe().length+risposteNuove().length;
  $('#nav').innerHTML=tabs.map(([k,l])=>`<button data-tab="${k}" ${ui.tab===k?'aria-current="page"':''}>${l}${k==='scambi'&&nSc?`<span class="nav-n">${nSc}</span>`:''}</button>`).join('');
  $('#nav').style.setProperty('--col',Math.ceil(tabs.length/2));
  $('#gday').textContent='Giornata '+S.giornata;
}
function nPlayers(){const a=S.box.length,d=S.box.filter(p=>p.dnp).length;return{a,d,played:a-d}}

const SOLO_ADMIN=['giornata','altro'];
// scheda Voti: solo l'immagine dei voti, rifatta quando cambia qualcosa che vi compare
function chiaveVoti(){
  return JSON.stringify([S.giornata,window.innerWidth>=800,S.teams.map(t=>[t.name,calcTeam(t,true).rows.map(r=>[r.kind,r.name,r.val,r.c.status,r.c.bonus||0,!!r.c.live,!!r.c.inCorso]),rosaGiornata(t.name).map(p=>[p.n,p.t,p.num])])]);
}
async function preparaVoti(chiave){
  try{
    const cv=await imgVoti(null,window.innerWidth<800,true);
    const blob=await new Promise(r=>cv.toBlob(r,'image/png'));
    const vecchia=ui.votiUrl,url=URL.createObjectURL(blob);
    // pronta prima di sostituirla, e con le sue misure: così la pagina non salta mentre si aggiorna
    try{const im=new Image();im.src=url;await im.decode()}catch(e){}
    ui.votiUrl=url;ui.votiW=cv.width/2;ui.votiH=cv.height/2;ui.votiErr='';
    if(vecchia)setTimeout(()=>URL.revokeObjectURL(vecchia),2000);
  }catch(e){ui.votiErr="Non riesco a creare l'immagine dei voti: ricarica la pagina."}
  ui.votiBusy=false;ui.votiChiave=chiave;
  if(ui.tab==='voti')render();
}
function viewVoti(){
  const k=chiaveVoti();
  if(k!==ui.votiChiave&&!ui.votiBusy){ui.votiBusy=true;setTimeout(()=>preparaVoti(k),0)}
  if(!ui.votiUrl)return `<section class="card"><p class="sub">${ui.votiErr?esc(ui.votiErr):"Preparo l'immagine dei voti…"}</p></section>`;
  return `<img class="voti" src="${ui.votiUrl}" width="${ui.votiW}" height="${ui.votiH}" alt="Voti di tutte le squadre, giornata ${S.giornata}">`;
}
function viewGiornata(){
  const res=dayResults().sort((a,b)=>b.total-a.total);
  const n=nPlayers();
  const miss=[];
  S.teams.forEach(t=>{[...t.starters,...t.bench].forEach(nm=>{if(nm&&calcPlayer(nm).status==='missing'&&!aRiposo(squadraDi(nm)))miss.push(nm+' ('+t.name+')')})});
  const status=n.a?`${n.played} giocatori con minuti, ${n.d} non scesi in campo.`:'Nessun boxscore caricato.';
  return `
  <section class="card">
    <h2>Boxscore</h2>
    <p class="sub">Apri la partita su Basketball Reference, seleziona tutto il testo della pagina e copialo, poi incollalo qui: viene letto e aggiunto subito, senza premere nulla. Va bene anche il CSV o solo la tabella. Ripeti per ogni partita.</p>
    <textarea id="paste" placeholder="Incolla qui una partita…" aria-label="Boxscore da incollare">${esc(ui.paste)}</textarea>
    <div class="row" style="margin-top:8px">
      <button class="grow" id="addBox">Aggiungi testo scritto</button>
      <button id="clearBox" class="danger">Svuota</button>
    </div>
    <div class="row" style="margin-top:8px"><label class="fbtn grow" for="csvFile">Oppure carica uno o più file CSV</label><input id="csvFile" type="file" accept=".csv,.txt,text/csv,text/plain" multiple hidden></div>
    <div class="status">${esc(ui.msg||status)}</div>
    ${miss.length&&n.a?`<div class="warnbox"><b>Non trovati nel boxscore (${miss.length}):</b> ${esc(miss.join(', '))}.<br>Valgono 0 punti: la squadra non ha giocato oppure il nome è scritto in modo diverso.</div>`:''}
    ${S.boxUndo?`<div style="margin-top:10px"><button id="undoBox" class="ghost">Annulla ultima modifica al boxscore</button></div>`:''}
  </section>
  <section class="card">
    <h2>Punti allenatori</h2>
    <p class="sub">Calcolati in automatico dal risultato della partita NBA dell'allenatore, quando è nel boxscore caricato. Puoi comunque correggerli a mano.</p>
    ${S.teams.map((t,i)=>`<div class="coachin"><label for="cp${i}"><b>${esc(t.name)}</b> <span class="det">${esc(t.coach)}</span></label><input id="cp${i}" type="number" inputmode="decimal" step="any" data-coach="${i}" value="${t.coachPts===''||t.coachPts==null?'':t.coachPts}" placeholder="0"></div>`).join('')}
  </section>
  <section class="card">
    <h2>Risultato di giornata</h2>
    <p class="sub">Punti fantasy e punti classifica che verranno assegnati.</p>
    <div class="list">${res.map(r=>`<div class="li" data-open="${S.teams.findIndex(t=>t.name===r.name)}" style="cursor:pointer">
      <div class="pos ${r.rank===1?'first':''}">${r.rank}</div><div class="nm">${esc(r.name)}</div>
      <div><div class="pts num">${fmt(r.total)}</div><div class="lp">+${r.lp} class.</div></div></div>`).join('')}</div>
  </section>
  <section class="card">
    <h2>Immagini</h2>
    <p class="sub">Voti di tutte le squadre e classifiche, pronti da condividere.</p>
    <div class="row"><button id="exVoti" class="grow">Voti di giornata</button><button id="exClass" class="grow">Classifiche</button></div>
  </section>
  <section class="card">
    <h2>Chiudi giornata</h2>
    <p class="sub">Aggiunge i punti classifica ai totali, passa alla giornata ${S.giornata+1} e svuota boxscore, punti allenatori e formazioni. Gli utenti inseriranno la nuova formazione quando carichi la foto del calendario: prima chiudi, poi carica la foto. Si può annullare.</p>
    ${ui.confirm?`${ui.avvisoChiusura?`<div class="warnbox">${esc(ui.avvisoChiusura)}</div>`:''}<div class="row"><button class="primary grow" id="closeYes">Conferma chiusura giornata ${S.giornata}</button><button id="closeNo">Annulla</button></div>`
      :`<button class="primary" id="closeBtn" ${(n.a||lvIniziati().length)&&!ui.salvoVoti?'':'disabled'}>${ui.salvoVoti===-1?'Salvo i voti…':'Chiudi giornata '+S.giornata}</button>`}
    ${S.undo?`<div style="margin-top:10px"><button id="undoBtn" class="ghost">Annulla ultima chiusura (giornata ${S.undo.giornata})</button></div>`:''}
  </section>`;
}

/* ---------- turni e avversari dal calendario NBA ----------
   Regola della lega: un turno per notte di partite, finché tutte le 30 squadre hanno giocato;
   per ogni squadra conta solo la sua prima partita; il blocco è all'inizio della prima partita che conta. */
function turniDaPartite(giorni,inizio){
  const nba=new Set(Object.keys(TEAM_COLORS).filter(c=>c!=='NYL')),viste=new Set(),turni=[],matchups={};
  for(const d of giorni){
    if(d.g<inizio||viste.size>=nba.size)continue;
    const conta=d.partite.filter(p=>nba.has(p.casa.s)&&nba.has(p.ospite.s)&&!/POSTPONED|CANCELED/i.test(p.tipo||'')&&(!viste.has(p.casa.s)||!viste.has(p.ospite.s)))
      .sort((a,b)=>Date.parse(a.t)-Date.parse(b.t));
    if(!conta.length)continue;
    const n=turni.length+1;
    conta.forEach(p=>{
      const fuori=p.ospite.s,casa=p.casa.s;
      if(!viste.has(fuori))matchups[fuori]={turno:n,home:false,opp:casa};
      if(!viste.has(casa))matchups[casa]={turno:n,home:true,opp:fuori};
      viste.add(fuori);viste.add(casa);
    });
    turni.push({n,lockAt:new Date(conta[0].t).toISOString(),gare:conta.map(p=>p.ospite.s+'@'+p.casa.s),daDefinire:conta.some(p=>p.orario===false)});
  }
  return{turni,matchups,mancano:[...nba].filter(c=>!viste.has(c))};
}
// le notti da cui si può far partire la giornata: quelle con partite, da ieri in avanti
function autoNotti(giorni){return giorni.slice(0,7).filter(d=>turniDaPartite(giorni,d.g).turni.length&&turniDaPartite([d],d.g).turni.length)}
async function autoCarica(){
  const io=ui.auto={carico:true};render();
  try{
    const da=pgPiu(pgStanotte(),-1);
    const giorni=await Promise.all(Array.from({length:14},(_,i)=>pgPiu(da,i)).map(async g=>{
      let limite;
      const r=await Promise.race([window.FANTA.partite({giorno:g}),new Promise((_,ko)=>{limite=setTimeout(()=>ko(new Error('tempo scaduto')),20000)})]);
      clearTimeout(limite);
      if(!r||!Array.isArray(r.partite))throw new Error('risposta non valida');
      return{g,partite:r.partite};
    }));
    if(ui.auto!==io)return;
    const notti=autoNotti(giorni);
    if(!notti.length)throw new Error('nessuna partita');
    // di partenza: la prima notte che non è ancora cominciata
    const futura=notti.find(d=>Date.parse(turniDaPartite(giorni,d.g).turni[0].lockAt)>Date.now());
    ui.auto={giorni,inizio:(futura||notti[notti.length-1]).g};
  }catch(e){if(ui.auto!==io)return;ui.auto={errore:true}}
  render();
}
function autoSalva(){
  const a=ui.auto;if(!a||!a.giorni)return;
  const en=calEntry(S.giornata);
  if(en.turni.some(x=>x.published)){ui.auto=null;render();toast('Ci sono voti già pubblicati: i turni non si sostituiscono');return}
  const p=turniDaPartite(a.giorni,a.inizio);
  en.turni=p.turni.map(x=>({n:x.n,lockAt:x.lockAt,published:false}));
  en.matchups=p.matchups;
  ui.auto=null;ui.calMsg='';save();render();toast(`Salvati ${p.turni.length} turni`);
}
const fmtTurno=iso=>new Date(iso).toLocaleString('it-IT',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Rome'});
function autoHtml(turni){
  if(!window.FANTA||!window.FANTA.partite||turni.some(x=>x.published))return '';
  const a=ui.auto;
  if(!a||a.errore)return `<button id="autoTurni" class="primary auto-tasto">Compila i turni dal calendario NBA</button>
    ${a?'<div class="warnbox">Non riesco a leggere le partite NBA. Riprova tra poco.</div>':''}`;
  if(a.carico)return '<div class="status">Leggo le partite NBA…</div>';
  const p=turniDaPartite(a.giorni,a.inizio);
  const primo=p.turni[0],passato=primo&&Date.parse(primo.lockAt)<=Date.now();
  return `<div class="auto-box">
    <label class="det" for="autoInizio">La giornata comincia</label>
    <select id="autoInizio">${autoNotti(a.giorni).map(d=>`<option value="${d.g}" ${d.g===a.inizio?'selected':''}>${fmtTurno(turniDaPartite(a.giorni,d.g).turni[0].lockAt)}${Date.parse(turniDaPartite(a.giorni,d.g).turni[0].lockAt)<=Date.now()?' (già iniziata)':''}</option>`).join('')}</select>
    ${p.turni.map(x=>`<div class="turno"><div class="turno-testa"><b>Turno ${x.n}</b><span class="det">blocco ${fmtTurno(x.lockAt)}${x.daDefinire?' · orario da confermare':''}</span></div><div class="turno-gare">${x.gare.map(esc).join(' · ')}</div></div>`).join('')}
    ${p.mancano.length?`<div class="warnbox">Senza partita in questi turni: ${p.mancano.map(esc).join(', ')}.</div>`:''}
    ${passato?'<div class="warnbox">Il turno 1 risulta già iniziato: salvando, le formazioni si bloccano subito e scattano recupero e penalità per chi non l\'ha inserita.</div>':''}
    ${turni.length?'<p class="sub">Salvando sostituisci i turni che ci sono adesso.</p>':''}
    <div class="row"><button id="autoSalva" class="primary grow">Salva questi turni</button><button id="autoNo" class="ghost">Annulla</button></div>
  </div>`;
}
function fotoCal(lista,g,alta){ // miniature per l'amministratore: si aprono e si possono eliminare
  return lista.length?`<div class="row" style="gap:12px;margin-top:10px;align-items:flex-start">${lista.map(p=>`<div class="cal-foto"><img src="${esc(p.url)}" alt="Foto calendario turni" class="calimg" data-lightbox="${esc(p.url)}" style="height:${alta}px;border-radius:8px;object-fit:cover"><button class="danger ${ui.delFoto===String(p.id)?'conferma':'ghost'}" data-delfoto="${esc(p.id)}" data-g="${g}">${ui.delFoto===String(p.id)?'Conferma':'Elimina'}</button></div>`).join('')}</div>`:'';
}
function viewCalendario(){
  const g=S.giornata;
  const en=calEntry(g);
  const photos=en.photos||[];
  const photoHtml=photos.length?`<div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${photos.map(p=>`<img src="${esc(p.url)}" alt="Foto calendario turni" class="calimg" data-lightbox="${esc(p.url)}" style="height:90px;border-radius:8px;object-fit:cover">`).join('')}</div>`:'';
  if(!AUTH.isOwner){
    // Gli utenti vedono solo l'immagine del calendario: nessun controllo di gestione per loro.
    const histPhotos=Object.keys(S.calendar||{}).map(Number).filter(n=>n!==g&&(S.calendar[n].photos||[]).length).sort((a,b)=>b-a);
    return `
    <section class="card">
      <h2>Calendario · Giornata ${g}</h2>
      ${photos.length?photoHtml:'<p class="sub">L\'amministratore non ha ancora caricato il calendario di questa giornata.</p>'}
    </section>
    ${histPhotos.length?`<section class="card"><h2>Giornate precedenti</h2>${histPhotos.map(n=>`<details class="hist"><summary>Giornata ${n}</summary>
        <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:8px">${(S.calendar[n].photos||[]).map(p=>`<img src="${esc(p.url)}" alt="Foto calendario turni" class="calimg" data-lightbox="${esc(p.url)}" style="height:70px;border-radius:8px;object-fit:cover">`).join('')}</div>
      </details>`).join('')}</section>`:''}`;
  }
  const turni=turniOf(g);
  const now=Date.now();
  const nextN=(turni.length?Math.max(...turni.map(t=>t.n)):0)+1;
  const fmtDT=iso=>new Date(iso).toLocaleString('it-IT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'});
  const gare=n=>{const m=matchupsOf(g)||{},s=new Set();Object.entries(m).forEach(([c,x])=>{if(x.turno===n)s.add(x.home?x.opp+'@'+c:c+'@'+x.opp)});return [...s]};
  const rowHtml=t=>{
    const lockedNow=!t.published&&now>=new Date(t.lockAt).getTime();
    const statusHtml=t.published?'<span class="tag-good">Voti pubblicati</span>'
      :lockedNow?'<span class="tag-bad">Bloccato — in attesa dei voti</span>'
      :`<span class="det">Si blocca ${fmtTurno(t.lockAt)}</span>`;
    const partite=gare(t.n);
    return `<div class="turno">
      <div class="turno-testa"><b>Turno ${t.n}</b>${statusHtml}</div>
      <input type="datetime-local" data-turnoat="${t.n}" value="${isoToRomeInput(t.lockAt)}" aria-label="Orario di blocco turno ${t.n} (ora italiana)">
      ${partite.length?`<div class="turno-gare">${partite.map(esc).join(' · ')}</div>`:''}
      <div class="row">
        <button data-pubturno="${t.n}" class="grow ${t.published?'ghost':''}" ${ui.salvoVoti?'disabled':''}>${ui.salvoVoti===t.n?'Salvo i voti…':t.published?'Annulla pubblicazione':'Pubblica voti'}</button>
        <button data-delturno="${t.n}" class="danger ghost" aria-label="Elimina turno ${t.n}">Elimina</button>
      </div>
    </div>`;
  };
  const histGiornate=Object.keys(S.calendar||{}).map(Number).filter(n=>n!==g&&turniOf(n).length).sort((a,b)=>b-a);
  return `
  <section class="card">
    <h2>Calendario · Giornata ${g}</h2>
    <p class="sub">Appena carichi la foto, gli utenti possono inserire la formazione. Turni e avversari si compilano qui sotto dal calendario NBA: da quando inizia un turno le formazioni si bloccano fino alla pubblicazione dei voti.</p>
    <div class="row" style="margin-top:8px"><label class="fbtn grow" for="calPhoto">${ui.calBusy?'Carico la foto…':'Carica foto del calendario'}</label><input id="calPhoto" type="file" accept="image/*" hidden ${ui.calBusy?'disabled':''}></div>
    ${ui.calMsg?`<div class="status">${esc(ui.calMsg)}</div>`:''}
    ${fotoCal(photos,g,90)}
    ${photos.length===1&&ui.delFoto===String(photos[0].id)?'<div class="warnbox">È l\'unica foto: senza, le formazioni tornano chiuse per gli altri finché non ne carichi un\'altra.</div>':''}
  </section>
  <section class="card">
    <h2>Turni della giornata ${g}</h2>
    ${turni.length?`<div class="list">${turni.map(rowHtml).join('')}</div>`:'<p class="sub">Nessun turno impostato: compilali qui sotto, altrimenti le formazioni non si bloccano.</p>'}
    ${autoHtml(turni)}
    <div class="turno-nuovo">
      <label class="det" for="newTurnoAt">A mano: data e ora della prima partita del turno ${nextN}</label>
      <input type="datetime-local" id="newTurnoAt">
      <button id="addTurno">Aggiungi turno ${nextN}</button>
    </div>
  </section>
  ${histGiornate.length?`<section class="card"><h2>Giornate precedenti</h2>${histGiornate.map(n=>{
      const t2=turniOf(n),e2=S.calendar[n]||{};
      return `<details class="hist"><summary>Giornata ${n} · ${t2.length} turni</summary>
        <div class="list">${t2.map(t=>`<div class="li"><div class="nm">Turno ${t.n}</div><div class="det">${fmtDT(t.lockAt)}${t.published?' · voti pubblicati':''}</div></div>`).join('')}</div>
        ${fotoCal(e2.photos||[],n,70)}
      </details>`;
    }).join('')}</section>`:''}`;
}

const POS=[
  {role:['CENTRI'],label:'Centro'},
  {role:['ALI'],label:'Ala'},
  {role:['ALI'],label:'Ala'},
  {role:['GUARDIE'],label:'Guardia'},
  {role:['GUARDIE'],label:'Guardia'},
  {role:['CENTRI','ALI','GUARDIE'],label:'Sesto uomo'}
];
function slotLabel(r){return r.kind==='cap'?'<span class="badge c">C ×2</span>':r.kind==='tit'?'<span class="badge">T</span>':r.kind==='coach'?'<span class="badge b">ALL</span>':'<span class="badge b">R ×½</span>'}
const nomeSlot=n=>n?esc(n):'<span class="det">Da scegliere</span>';
function detailLine(r){
  if(!r.name)return '';
  const c=r.c;
  if(r.kind==='coach')return '';
  if(c.status==='dnp')return '<span class="tag-bad">Non è sceso in campo</span>';
  if(c.attesa)return '<span class="det">Non ancora entrato</span>';
  if(c.status==='missing')return ''; // chi non è ancora in un boxscore non ha scritte sulla scheda
  const p=c.p;
  let s=`${p.pts} pt · ${p.reb} rb · ${p.ast} as · ${p.stl} st · ${p.blk} bl · ${p.tov} pp · ${p.pf} f`;
  if(c.foul)s+=' · <span class="tag-bad">6 falli −5</span>';
  if(c.bonus)s+=` · <span class="tag-good">${c.T>=4?'bonus':c.T===3?'tripla doppia':'doppia doppia'} +${c.bonus}</span>`;
  return s;
}
function viewSquadre(){
  const t=S.teams[ui.team];const ct=calcTeam(t,true);
  const roster=rosaGiornata(t.name);
  const mine=canEditTeam(ui.team);
  const lockT=(!AUTH.isOwner)?activeLockTurno():null;
  const attesa=!AUTH.isOwner&&attesaCalendario();
  const rec=recuperata(t);
  const canEdit=mine&&!lockT&&!attesa&&!(rec&&!AUTH.isOwner);
  const en=calEntry(S.giornata);
  // Dall'inizio del turno 1 della giornata la rosa schierabile (titolari+sesto+panchina) si
  // congela: per chi non è amministratore si può solo riordinare tra i giocatori già scelti,
  // mai pescarne uno nuovo dal resto del roster. Vale per tutta la giornata, anche dopo che
  // l'amministratore pubblica i voti di un turno (cosa che sblocca solo l'ORDINE tra questi).
  const frozenPool=AUTH.isOwner?null:rosaScelta(ui.team);
  const coachLocked=!AUTH.isOwner&&!!en.frozen;
  const chips=`<div class="chips" role="group" aria-label="Squadra">${S.teams.map((x,i)=>`<button class="chip" data-team="${i}" aria-pressed="${i===ui.team}">${esc(x.name)}</button>`).join('')}</div>`;
  const opts=(cur,secs,restrict,guard)=>{
    let list=roster.filter(x=>secs.includes(x.s)).slice().sort(byName);
    if(restrict)list=list.filter(x=>norm(x.n)===norm(cur)||!hasPlayed(x.n));
    if(guard)list=list.filter(x=>norm(x.n)===norm(cur)||guard(x.n));
    if(frozenPool&&!secs.includes('COACH'))list=list.filter(x=>norm(x.n)===norm(cur)||frozenPool.has(norm(x.n)));
    const names=list.map(x=>x.n);
    const has=names.some(n=>norm(n)===norm(cur));
    const curP=roster.find(x=>norm(x.n)===norm(cur));
    return (has?'':`<option selected value="${esc(cur)}">${cur?esc(cur):'— scegli —'}${curP&&curP.t?' · '+esc(curP.t.trim())+esc(matchupText(curP.t)):''}</option>`)+list.map(x=>`<option value="${esc(x.n)}" ${norm(x.n)===norm(cur)?'selected':''}>${esc(x.n)}${x.t?' · '+esc(x.t.trim()):''}${esc(matchupText(x.t))}</option>`).join('');
  };
  const rosterOf=name=>roster.find(x=>norm(x.n)===norm(name));
  // Panchina: il sesto uomo è a tutti gli effetti una riserva (non può fare il capitano, ma
  // conta per il vincolo di ruolo). Tra sesto uomo + panchina insieme deve sempre restare
  // almeno un centro, un'ala e una guardia (così si può sempre sostituire un titolare
  // indisponibile con un compagno di ruolo).
  const BENCH_ROLES=['CENTRI','ALI','GUARDIE'];
  // nelle tendine compaiono solo gli spostamenti ammessi (vedi lineupMove)
  const ammesso=(campo,i)=>nome=>{const n=lineupMove(t,campo,i,nome,!AUTH.isOwner||ui.team===MY_TEAM);return!!n&&lineupChanges(t,n)};
  const starterRows=ct.rows.filter(r=>r.kind==='cap'||r.kind==='tit');
  // Quintetto in formato "campo": centro in alto, due ali e due guardie sotto — come nello
  // schema di riferimento — più il sesto uomo (libero) e la panchina mostrati come riquadri a parte.
  const pcard=(r,i,extraCls)=>{
    const pos=POS[i];
    const sel=(ui.edit&&canEdit)?`<select data-slot="starters:${i}" aria-label="${esc(pos.label)} ${i+1}">${opts(r.name,pos.role,false,ammesso('starters',i))}</select>`:'';
    const played=hasPlayed(r.name);
    const isCap=(t.captain??0)===i;
    const canCaptain=i<5; // il sesto uomo non può essere capitano
    const capDisabled=played&&!isCap&&!eraCapitano(t,r.name);
    const capTitle=capDisabled?' title="La sua partita è già passata: non può essere scelto come capitano adesso"':'';
    const capInput=(ui.edit&&canEdit&&canCaptain)?`<label class="caplabel"${capTitle}><input type="radio" name="captainSel" data-cap="${i}" ${isCap?'checked':''} ${capDisabled?'disabled':''}> Capitano${capDisabled?' (bloccato)':''}</label>`:'';
    const rp=rosterOf(r.name);
    return `<div class="pcard ${extraCls||''}">
      <div class="pc-top">${slotLabel(r)}<span class="postag">${esc(pos.label)}</span><span class="pts num${lvClasse(r.c)}">${r.name?fmt(r.val):'—'}</span></div>
      <div class="pc-main">${conCroce(jerseyIcon(rp&&rp.t,rp&&rp.num),r.name)}<div class="pc-name">${nomeSlot(r.name)}</div></div>
      ${matchupHtml(rp&&rp.t)}
      <div class="pc-det">${detailLine(r)}</div>
      ${sel}${capInput}
    </div>`;
  };
  const posClass=['s-c','s-a1','s-a2','s-g1','s-g2'];
  const courtSvg=`<svg class="court-svg" viewBox="0 0 300 220" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <rect x="2" y="2" width="296" height="216" rx="14" fill="none" stroke="var(--accent)" stroke-opacity=".22" stroke-width="2"/>
    <rect x="100" y="2" width="100" height="66" fill="none" stroke="var(--accent)" stroke-opacity=".22" stroke-width="2"/>
    <circle cx="150" cy="68" r="26" fill="none" stroke="var(--accent)" stroke-opacity=".22" stroke-width="2" stroke-dasharray="4 4"/>
    <path d="M18 2 Q18 150 150 150 Q282 150 282 2" fill="none" stroke="var(--accent)" stroke-opacity=".22" stroke-width="2"/>
    <circle cx="150" cy="16" r="3" fill="var(--accent)" fill-opacity=".3"/>
  </svg>`;
  const courtHtml=`<div class="court">${courtSvg}<div class="court-grid">${starterRows.slice(0,5).map((r,i)=>pcard(r,i,posClass[i])).join('')}</div></div>`;
  const sixthHtml=pcard(starterRows[5],5,'sixth-card');
  const coachHtml=ct.rows.filter(r=>r.kind==='coach').map((r,i)=>{
    const sel=(ui.edit&&canEdit&&!coachLocked)?`<select data-slot="coach:${i}" aria-label="Allenatore">${opts(r.name,['COACH'],false)}</select>`:'';
    const rp=rosterOf(r.name);
    return `<div class="slot"><div style="min-width:0"><div class="nm">${slotLabel(r)}${coachIcon(rp&&rp.t)}${nomeSlot(r.name)}</div>${matchupHtml(rp&&rp.t)}${sel}</div>
      <div class="pts num${lvClasse(r.c)}">${r.name?fmt(r.val):'—'}</div></div>`;
  }).join('');
  const benchCardsHtml=ct.rows.filter(r=>r.kind==='ris').map((r,i)=>{
    const sel=(ui.edit&&canEdit)?`<select data-slot="bench:${i}" aria-label="Panchina ${i+1}">${opts(r.name,BENCH_ROLES,false,ammesso('bench',i))}</select>`:'';
    const rp=rosterOf(r.name);
    const role=roleOf(r.name,t.name);
    const roleLabel=role==='CENTRI'?'Centro':role==='ALI'?'Ala':role==='GUARDIE'?'Guardia':'';
    return `<div class="pcard bench-card">
      <div class="pc-top">${roleLabel?`<span class="postag">${esc(roleLabel)}</span>`:'<span></span>'}<span class="pts num${lvClasse(r.c)}">${r.name?fmt(r.val):'—'}</span></div>
      <div class="pc-main">${conCroce(jerseyIcon(rp&&rp.t,rp&&rp.num),r.name)}<div class="pc-name">${nomeSlot(r.name)}</div></div>
      ${matchupHtml(rp&&rp.t)}
      ${r.c.live?`<div class="pc-det">${detailLine(r)}</div>`:''}
      ${sel}
    </div>`;
  }).join('');
  const body=`<div class="grp eyebrow">Quintetto</div>${courtHtml}
    <div class="reserves-row">
      <div class="sixth-box"><div class="grp eyebrow" style="margin-top:0">Sesto uomo</div>${sixthHtml}</div>
      <div class="bench-box"><div class="grp eyebrow" style="margin-top:0">Panchina</div><div class="bench-grid">${benchCardsHtml}</div></div>
    </div>
    <div class="grp eyebrow">Allenatore</div>${coachHtml}`;
  const quickOpen=ui.lineupMsg?' open':'';
  const quickHtml=AUTH.isOwner?`<details class="card lineupBox"${quickOpen}>
    <summary>Formazioni rapide (incolla dal forum)</summary>
    <p class="sub" style="margin-top:10px">Incolla qui il testo con le formazioni di tutte le squadre (va bene copiato dal forum): riconosco il capitano da (C)/(CAPITANO) e il sesto uomo da (SIXTH)/(6th), e assegno centro/ali/guardie dal ruolo in rosa. La prima volta scrivi anche chi è chi, una riga per utente: NomeUtente è NOMESQUADRA — lo ricordo per le prossime volte.</p>
    <textarea id="lineupPaste" placeholder="Incolla qui le formazioni…" aria-label="Formazioni da incollare">${esc(ui.lineupPaste||'')}</textarea>
    <div class="row" style="margin-top:8px"><button class="primary grow" id="applyLineups">Applica a tutte le squadre</button></div>
    ${ui.lineupMsg?`<div class="status" style="white-space:pre-line">${esc(ui.lineupMsg)}</div>`:''}
  </details>`:'';
  const editBtnHtml=canEdit?`<button id="editBtn" class="${ui.edit?'primary':''}">${ui.edit?'Fatto':'Modifica formazione'}</button>`:'';
  const inCorso=turnoInCorso();
  const turnoBanner=inCorso?`<div class="warnbox">Turno ${inCorso} in corso</div>`:'';
  // scambi a giornata in corso: chi resta qui fino a fine giornata e chi arriva dalla prossima
  const netti=[...sospesi().values()],nomiDi=f=>netti.filter(f).map(v=>esc(v.n)).join(', ');
  const restano=nomiDi(v=>v.da===t.name),arrivano=nomiDi(v=>v.a===t.name);
  const scambioBanner=restano||arrivano?`<div class="warnbox">Scambio a giornata in corso.${restano?` Per la giornata ${S.giornata} restano qui: <b>${restano}</b>.`:''}${arrivano?` Arrivati, in formazione dalla giornata ${S.giornata+1}: <b>${arrivano}</b>.`:''}</div>`:'';
  const recBanner=rec?`<div class="warnbox">Formazione non inserita prima del turno 1: vale quella del turno 1 della giornata ${t.recuperataDa}, bloccata per tutta la giornata.${AUTH.isOwner?' Solo tu, da amministratore, puoi correggerla.':''}</div>`:'';
  const attesaBanner=attesa?`<div class="warnbox">Le formazioni della giornata ${S.giornata} si aprono quando l'amministratore carica il calendario.</div>`:'';
  const noMatchupHint=(!attesa&&!matchupsOf(S.giornata)&&(mine||AUTH.isOwner))?`<p class="sub" style="margin-top:6px">${!AUTH.isOwner?'Turni e avversari non ancora inseriti: la foto è in Calendario.':attesaCalendario()?'Carica il calendario di questa giornata nella scheda Calendario.':'Avversari non ancora inseriti: manda la foto del calendario in chat.'}</p>`:'';
  return `${quickHtml}${chips}<section class="card">
    <div class="row"><h2 class="grow" style="font-size:18px">${esc(t.name)}</h2>
    <button id="exTeam" aria-label="Esporta immagine">Immagine</button>${editBtnHtml}</div>
    <div class="tot"><span class="eyebrow">Totale parziale${lvEtichetta(ct)}</span><span class="num">${fmt(ct.total)}</span></div>
    ${attesaBanner}
    ${recBanner}
    ${turnoBanner}
    ${scambioBanner}
    ${noMatchupHint}
    ${(ui.edit&&canEdit)?'<p class="sub" style="margin-top:8px">Il quintetto ha ruoli fissi: centro, due ali, due guardie — tra questi cinque scegli il capitano con il pallino (vale punti doppi). Il sesto uomo è libero e non può essere capitano, ma conta come riserva: tra sesto uomo e panchina insieme deve sempre esserci almeno un centro, un\'ala e una guardia, così puoi sempre sostituire chi non gioca con uno dello stesso ruolo. Se scegli un giocatore già schierato, i due si scambiano di posto; nell\'elenco trovi solo gli spostamenti che lasciano la formazione in regola. Chi ha già giocato può scendere in panchina, passare tra titolare e sesto uomo e tornare dov\'era, finché non scatta il blocco del turno successivo. Chi ha già giocato ed era in panchina al blocco non può salire in campo né diventare capitano. Conta come già giocato anche chi non è sceso in campo, se la partita della sua squadra è passata.</p>':''}
    ${body}
    <div class="tot"><span class="eyebrow">Totale parziale${lvEtichetta(ct)}</span><span class="num">${fmt(ct.total)}</span></div>
  </section>`;
}

/* ---------- scelta del giocatore: elenco diviso per ruolo, per cognome, con le maglie ----------
   Le tendine di viewSquadre restano (nascoste) e fanno da fonte: dicono chi si può scegliere e
   applicano la scelta con le regole di sempre. Qui cambia solo come si sceglie */
const SG_RUOLI=[['CENTRI','Centri'],['ALI','Ali'],['GUARDIE','Guardie'],['COACH','Allenatori']];
const SG={slot:'',scambio:0,html:'',indietro:0}; // scambio: 1 le due rose, 2 il riepilogo
const tendina=slot=>document.querySelector(`#view select[data-slot="${slot}"]`);
const titoloPosto=slot=>{const[f,i]=slot.split(':');return f==='starters'?POS[+i].label:f==='bench'?'Panchina':'Allenatore'};
function preparaScelte(){
  document.querySelectorAll('#view select[data-slot]').forEach(s=>{
    s.classList.add('sel-nascosta');s.tabIndex=-1;s.setAttribute('aria-hidden','true');
    const b=document.createElement('button');
    b.type='button';b.className='cambia';b.dataset.apriScelta=s.dataset.slot;b.disabled=s.disabled;
    b.textContent=s.value?'⇄ Cambia':'+ Scegli';
    b.setAttribute('aria-label',(s.value?'Cambia ':'Scegli ')+titoloPosto(s.dataset.slot).toLowerCase()+(s.value?': '+s.value:''));
    s.after(b);
  });
  aggiornaScelta();
}
function elencoScelta(s){
  const sq=S.teams[ui.team],rosa=rosaGiornata(sq.name),partite=matchupsOf(S.giornata),netti=sospesi();
  const dove=nome=>{ // dove si trova ora in formazione: scegliendolo i due si scambiano
    const k=norm(nome),i=sq.starters.findIndex(n=>norm(n)===k);
    if(i>=0)return i===5?'Sesto uomo':i===(sq.captain??0)?'Capitano':'Quintetto';
    return sq.bench.some(n=>norm(n)===k)?'Panchina':'';
  };
  const voci=[...s.options].filter(o=>o.value).map(o=>({n:o.value,p:rosa.find(x=>norm(x.n)===norm(o.value))||{},scelto:o.value===s.value}));
  const riga=v=>{
    const p=v.p,m=matchupOf(p.t),posto=dove(v.n);
    const gara=m?`T${m.turno} ${m.home?'🏠':'✈️'} ${m.opp}`:aRiposo(p.t)?'squadra a riposo':partite&&p.t?'nessuna partita':'';
    const via=netti.get(norm(v.n)),ceduto=via&&via.da===sq.name?'ceduto a '+via.a:''; // resta schierabile fino a fine giornata
    return`<button class="sg-riga" data-scegli="${esc(v.n)}" aria-current="${v.scelto}">${p.s==='COACH'?coachIcon(p.t):conCroce(jerseyIcon(p.t,p.num),v.n)}<span class="sg-testo"><span class="sg-nome">${esc(v.n)}</span><span class="sg-det">${esc([(p.t||'').trim(),gara,ceduto].filter(Boolean).join(' · '))}</span></span>${v.scelto?'<span class="sg-tag qui">✓ Ora qui</span>':posto?`<span class="sg-tag">${posto}</span>`:''}</button>`;
  };
  // chi è arrivato con uno scambio a giornata in corso non è tra le scelte: lo si dice
  const[campo,i]=SG.slot.split(':'),ruoli=campo==='starters'?POS[+i].role:campo==='bench'?['CENTRI','ALI','GUARDIE']:['COACH'];
  const arrivano=[...netti.values()].filter(v=>v.a===sq.name&&ruoli.includes((schedaDi(v.n)||v.p||{}).s)).map(v=>esc(v.n));
  return[...SG_RUOLI,['','Altri']].map(([ruolo,titolo])=>{
    const lista=voci.filter(v=>ruolo?v.p.s===ruolo:!SG_RUOLI.some(([r])=>r===v.p.s)).sort((a,b)=>byName(a.n,b.n)); // per cognome
    return lista.length?`<div class="sg-ruolo">${titolo}</div>${lista.map(riga).join('')}`:'';
  }).join('')+(arrivano.length?`<p class="sg-nota">Arrivati con uno scambio, schierabili dalla giornata ${S.giornata+1}: ${arrivano.join(', ')}</p>`:'');
}
function apriScelta(slot){
  const s=tendina(slot);if(!s||s.disabled)return;
  SG.slot=slot;SG.scambio=0;SG.html='';
  $('#sceltaTitolo').textContent=titoloPosto(slot);
  $('#sceltaSotto').textContent=s.value?'Al posto di '+s.value:'Posto libero';
  mostraScelta();
}
function apriScambio(){
  const mia=miaSquadra();if(mia==null||!S.teams[ui.scA]||ui.scA===mia)return;
  SG.scambio=1;SG.slot='';SG.html='';
  mostraScelta();
}
function mostraScelta(){
  $('#sceltaPiede').hidden=!SG.scambio;
  $('#scelta').classList.toggle('pieno',!!SG.scambio); // la proposta di scambio prende tutto lo schermo
  const x=$('#sceltaChiudi');x.textContent=SG.scambio?'←':'✕';x.setAttribute('aria-label',SG.scambio?'Indietro':'Chiudi');
  $('#scelta').hidden=false;document.body.style.overflow='hidden';
  if(!(history.state&&history.state.fantaScelta))history.pushState({fantaScelta:1},''); // il tasto indietro chiude l'elenco
  aggiornaScelta();
  $('#sceltaCorpo').scrollTop=0;
  $('#sceltaChiudi').focus({preventScroll:true});
}
// se la pagina si ridisegna con l'elenco aperto (voti, formazioni, blocco del turno) l'elenco la segue
function aggiornaScelta(){
  if($('#scelta').hidden)return;
  if(SG.scambio){
    if(ui.tab!=='scambi'||(AUTH.isOwner&&ui.scVista==='diretto')||miaSquadra()==null||!S.teams[ui.scA]||ui.scA===miaSquadra())return chiudiScelta();
    const v=scSchermata(),c=$('#sceltaCorpo');
    $('#sceltaTitolo').textContent=v.titolo;$('#sceltaSotto').textContent=v.sotto;
    if(v.corpo+v.piede===SG.html)return;
    const y=c.scrollTop;c.innerHTML=v.corpo;c.scrollTop=y;$('#sceltaPiede').innerHTML=v.piede;SG.html=v.corpo+v.piede;
    return;
  }
  const s=tendina(SG.slot);
  if(!s||s.disabled){chiudiScelta();toast('La formazione ora è bloccata');return}
  const html=elencoScelta(s);
  if(html===SG.html)return;
  const c=$('#sceltaCorpo'),y=c.scrollTop;c.innerHTML=html;c.scrollTop=y;SG.html=html;
}
function chiudiScelta(daIndietro){
  if($('#scelta').hidden)return;
  $('#scelta').hidden=true;$('#sceltaCorpo').replaceChildren();SG.scambio=0;
  document.body.style.overflow='';
  if(!daIndietro&&history.state&&history.state.fantaScelta){SG.indietro++;history.back()}
}
function scegliGiocatore(nome){
  const s=tendina(SG.slot);
  chiudiScelta();
  if(!s||s.disabled||!AUTH.isOwner&&lineupsLockedForUsers()){toast('La formazione ora è bloccata');return render()}
  if(s.value===nome)return;
  if(![...s.options].some(o=>o.value===nome)){toast('Questo spostamento non è più possibile');return render()}
  s.value=nome;
  s.dispatchEvent(new Event('change',{bubbles:true})); // lo applica il gestore delle tendine
}
window.addEventListener('popstate',e=>{
  if(SG.indietro>0){SG.indietro--;if(!$('#scelta').hidden)history.pushState({fantaScelta:1},'');return}
  if(!(e.state&&e.state.fantaScelta)){
    if(SG.scambio===2&&!$('#scelta').hidden){SG.scambio=1;history.pushState({fantaScelta:1},'');render();return} // dal riepilogo si torna alle rose
    chiudiScelta(true);
  }
});

/* ---------- penalità: il +1 lo aggiunge il database a chi non mette la formazione prima del turno 1 ---------- */
let PEN=null,penCoda=Promise.resolve(); // {tot:{SQUADRA:n}, registro:[{g,squadra,recuperata,quando}]}
function penalitaNuove(){ // le automatiche della giornata in corso che l'amministratore non ha ancora visto
  if(!AUTH.isOwner)return[];
  let viste='';try{viste=localStorage.getItem('fantanba-penalita-viste')||''}catch(e){}
  return((PEN&&PEN.registro)||[]).filter(v=>v.g===S.giornata&&String(v.quando)>viste);
}
/* ---------- notifiche sul telefono (solo sul sito) ---------- */
const NOTIFICHE=window.FANTA&&window.FANTA.notifiche;
let NOTIF='',notifMostra=false;
const SCHEDE_AVVISO=['squadre','voti','classifica','scambi'];
function segnaNotificheNo(){try{localStorage.setItem('fantanba-notifiche-no','1')}catch(e){}}
async function leggiNotifiche(){
  if(!NOTIFICHE)return;
  try{NOTIF=await NOTIFICHE.stato()}catch(e){return}
  let no=false;try{no=!!localStorage.getItem('fantanba-notifiche-no')}catch(e){}
  notifMostra=!no&&(NOTIF==='spente'||NOTIF==='iphone'); // l'invito compare finché non si sceglie
  render();
}
function disegnaCampana(){
  const c=$('#campana');if(!c)return;
  c.hidden=!NOTIF||NOTIF==='assenti';
  c.textContent=NOTIF==='attive'?'🔔':'🔕';
  c.setAttribute('aria-label',NOTIF==='attive'?'Notifiche attive':'Notifiche spente');
}
function avvisoNotifiche(){
  if(!notifMostra)return'';
  const b=(...x)=>`<div class="row" style="margin-top:8px">${x.join('')}</div>`;
  const testo={
    spente:'<b>Notifiche sul telefono</b><br>Un avviso quando si aprono le formazioni, un’ora prima di ogni turno, quando escono i voti, quando si chiude la giornata, per le proposte di scambio e per le notizie dei tuoi preferiti.'+b('<button class="primary" id="notifSi">Attiva notifiche</button>','<button id="notifNo">Non ora</button>'),
    attive:'Le notifiche sono attive su questo telefono.'+b('<button id="notifSpegni">Disattiva</button>','<button id="notifNo">Chiudi</button>'),
    bloccate:'Le notifiche di FantaNBA sono bloccate: riattivale nelle impostazioni del telefono, poi riapri l’app.'+b('<button id="notifNo">Ho capito</button>'),
    iphone:'<b>Notifiche su iPhone</b><br>Apri il sito in Safari, tocca Condividi e poi «Aggiungi alla schermata Home». Apri FantaNBA dalla nuova icona e attiva le notifiche.'+b('<button id="notifNo">Ho capito</button>')
  }[NOTIF];
  return testo?`<div class="warnbox" style="margin:0 0 10px">${testo}</div>`:'';
}
function attivaNotifiche(){
  NOTIFICHE.attiva().then(s=>{NOTIF=s;notifMostra=s==='bloccate';render();toast(s==='attive'?'Notifiche attivate':'Notifiche non attivate')})
    .catch(()=>toast('Non riesco ad attivare le notifiche, riprova'));
}
function toccoCampana(){
  if(NOTIF==='spente')return attivaNotifiche();
  notifMostra=!notifMostra;render();window.scrollTo(0,0);
}
function vaiDaAvviso(v){
  v=String(v||'');
  chiudiScheda(true);chiudiScelta(true);
  if(v.startsWith('news:')){ // «news:<link> <giocatore>»: si apre proprio quella notizia
    const s=v.slice(5),i=s.indexOf(' ');
    ui.newsVista='preferiti';ui.prefChi='';go('news');
    return apriNotizia(i<0?s:s.slice(0,i),i<0?'News NBA':s.slice(i+1));
  }
  if(SCHEDE_AVVISO.includes(v)){chiudiNotizia();if(v==='scambi')ui.scVista='proposte';go(v)}
}
window.addEventListener('fanta:vai',e=>vaiDaAvviso(e.detail));
function avvisoPenalita(){
  const nuove=penalitaNuove();if(!nuove.length)return'';
  const senza=nuove.filter(v=>!v.recuperata).map(v=>v.squadra);
  return `<div class="warnbox" style="margin:0 0 10px">Giornata ${S.giornata}: formazione non inserita in tempo da <b>${esc(nuove.map(v=>v.squadra).join(', '))}</b>. Recuperata quella precedente e aggiunta una penalità a testa${senza.length?` (nessuna formazione da recuperare per ${esc(senza.join(', '))})`:''}.<div class="row" style="margin-top:8px"><button id="penViste">Ho visto</button></div></div>`;
}
function cambiaPenalita(nome,d){
  if(!AUTH.isOwner)return;
  if(!PEN){toast('Penalità non ancora caricate, riprova tra un attimo');return}
  const doc=clone(PEN);doc.tot=doc.tot||{};doc.registro=doc.registro||[];
  doc.tot[nome]=Math.max(0,(Number(doc.tot[nome])||0)+d);
  PEN=doc;render();
  penCoda=penCoda.then(async()=>{const db=await claude.use('db');await db.doc('league/penalita').set(doc)}).catch(()=>toast('Penalità non salvata, riprova'));
}
function viewPenalita(){
  const tot=(PEN&&PEN.tot)||{};
  const L=S.teams.map(t=>({name:t.name,n:Number(tot[t.name])||0})).sort((a,b)=>b.n-a.n||a.name.localeCompare(b.name));
  const reg=((PEN&&PEN.registro)||[]).slice().reverse();
  const btn=(r,d)=>AUTH.isOwner?`<button data-pen="${esc(r.name)}" data-d="${d}" ${d<0&&!r.n?'disabled':''} aria-label="${d<0?'Togli':'Aggiungi'} una penalità a ${esc(r.name)}">${d<0?'−':'+'}</button>`:'';
  return `<section class="card"><h2>Penalità</h2>
    <div class="list">${L.map(r=>`<div class="li pen"><div class="nm">${esc(r.name)}</div><div class="pen-ctl">${btn(r,-1)}<span class="pts num">${PEN?r.n:'…'}</span>${btn(r,1)}</div></div>`).join('')}</div>
  </section>${reg.length?`<section class="card"><h2>Assegnate in automatico</h2><div class="list">${reg.map(v=>`<div class="li pen"><div class="nm">${esc(v.squadra)}</div><div class="sub">Giornata ${Number(v.g)}</div></div>`).join('')}</div></section>`:''}`;
}

function viewClassifica(){
  const res=dayResults();const hasDay=S.box.length>0;
  const corr=AUTH.isOwner&&ui.editTot;
  const L=standingsList();
  const lpOf=n=>res.find(r=>r.name===n).lp;
  const hist=(S.history||[]).slice().reverse();
  const dres=res.slice().sort((x,y)=>y.total-x.total);
  const dayCard=`<section class="card"><div class="row"><h2 class="grow">Classifica di giornata ${S.giornata}</h2>${hasDay?'<button id="exDay">Immagine</button>':''}</div>
    ${hasDay?'':`<p class="sub">${AUTH.isOwner?'Carica un boxscore nella scheda Giornata per vedere la classifica.':'La classifica di giornata compare quando ci sono i voti.'}</p>`}
    ${hasDay?`<div class="list" style="margin-top:6px">${dres.map(r=>`<div class="li" data-open="${S.teams.findIndex(t=>t.name===r.name)}" style="cursor:pointer"><div class="pos ${r.rank===1?'first':''}">${r.rank}</div><div class="nm">${esc(r.name)}</div><div><div class="pts num">${fmt(r.total)}</div><div class="lp">+${r.lp} class.</div></div></div>`).join('')}</div>`:''}
  </section>`;
  return dayCard+`<section class="card">
    <div class="row"><h2 class="grow">Classifica generale</h2><button id="exClass2">Immagine</button>${AUTH.isOwner?`<button id="editTot" class="${corr?'primary':''}">${corr?'Fatto':'Correggi totali'}</button>`:''}</div>
    <div class="list" style="margin-top:6px">${L.map(r=>`<div class="li"><div class="pos ${r.rank===1?'first':''}">${r.rank}</div><div class="nm">${esc(r.name)}</div>
      <div>${corr?`<input type="number" inputmode="numeric" style="width:84px" data-tot="${esc(r.name)}" value="${r.pts}" aria-label="Totale ${esc(r.name)}">`:`<div class="pts num">${r.pts}</div>${hasDay?`<div class="lp">+${lpOf(r.name)}</div>`:''}`}</div></div>`).join('')}</div>
  </section>
  <section class="card"><h2>Storico giornate</h2>
    ${hist.length?hist.map(h=>`<details class="hist"><summary>Giornata ${h.giornata} · vince ${esc(h.rows[0].name)} (${fmt(h.rows[0].total)})</summary>
      <div class="list">${h.rows.map(r=>`<div class="li"><div class="pos">${r.rank}</div><div class="nm">${esc(r.name)}</div><div><div class="pts num" style="font-size:16px">${fmt(r.total)}</div><div class="lp">+${r.lp}</div></div></div>`).join('')}</div></details>`).join('')
      :'<p class="sub">Le giornate chiuse compariranno qui.</p>'}
  </section>`;
}

const SECS=[['COACH','Allenatori','Coach'],['CENTRI','Centri','Centro'],['ALI','Ali','Ala'],['GUARDIE','Guardie','Guardia']];

/* ---------- icona casacca ---------- */
const TEAM_COLORS={
  ATL:{bg:'#E03A3E',fg:'#fff'},BOS:{bg:'#007A33',fg:'#fff'},BRK:{bg:'#000000',fg:'#fff'},
  CHA:{bg:'#1D1160',fg:'#fff'},CHI:{bg:'#CE1141',fg:'#fff'},CLE:{bg:'#860038',fg:'#FDBB30'},
  DAL:{bg:'#00538C',fg:'#fff'},DEN:{bg:'#0E2240',fg:'#FEC524'},DET:{bg:'#C8102E',fg:'#fff'},
  GSW:{bg:'#1D428A',fg:'#FFC72C'},HOU:{bg:'#CE1141',fg:'#fff'},IND:{bg:'#002D62',fg:'#FDBB30'},
  LAC:{bg:'#C8102E',fg:'#fff'},LAL:{bg:'#552583',fg:'#FDB927'},MEM:{bg:'#5D76A9',fg:'#fff'},
  MIA:{bg:'#98002E',fg:'#fff'},MIL:{bg:'#00471B',fg:'#EEE1C6'},MIN:{bg:'#0C2340',fg:'#236192'},
  NOP:{bg:'#0C2340',fg:'#C8963E'},NYK:{bg:'#006BB6',fg:'#F58426'},NYL:{bg:'#006BB6',fg:'#F58426'},
  OKC:{bg:'#007AC1',fg:'#fff'},ORL:{bg:'#0077C0',fg:'#fff'},PHI:{bg:'#006BB6',fg:'#ED174C'},
  PHX:{bg:'#1D1160',fg:'#E56020'},POR:{bg:'#E03A3E',fg:'#fff'},SAC:{bg:'#5A2D81',fg:'#63727A'},
  SAS:{bg:'#8A8D8F',fg:'#000'},TOR:{bg:'#CE1141',fg:'#fff'},UTA:{bg:'#002B5C',fg:'#F9A01B'},
  WAS:{bg:'#002B5C',fg:'#E31837'}
};
const TEAM_FULLNAMES={
  ATL:'Atlanta Hawks',BOS:'Boston Celtics',BRK:'Brooklyn Nets',CHA:'Charlotte Hornets',
  CHI:'Chicago Bulls',CLE:'Cleveland Cavaliers',DAL:'Dallas Mavericks',DEN:'Denver Nuggets',
  DET:'Detroit Pistons',GSW:'Golden State Warriors',HOU:'Houston Rockets',IND:'Indiana Pacers',
  LAC:'LA Clippers',LAL:'Los Angeles Lakers',MEM:'Memphis Grizzlies',MIA:'Miami Heat',
  MIL:'Milwaukee Bucks',MIN:'Minnesota Timberwolves',NOP:'New Orleans Pelicans',NYK:'New York Knicks',
  OKC:'Oklahoma City Thunder',ORL:'Orlando Magic',PHI:'Philadelphia 76ers',PHX:'Phoenix Suns',
  POR:'Portland Trail Blazers',SAC:'Sacramento Kings',SAS:'San Antonio Spurs',TOR:'Toronto Raptors',
  UTA:'Utah Jazz',WAS:'Washington Wizards'
};
/* ---------- mappa nome squadra (come scritto da CBS) -> abbreviazione ---------- */
const TEAM_NAME_MAP=[
  [/atlanta/,'ATL'],[/boston/,'BOS'],[/brooklyn/,'BRK'],[/charlotte/,'CHA'],
  [/chicago/,'CHI'],[/cleveland/,'CLE'],[/dallas/,'DAL'],[/denver/,'DEN'],
  [/detroit/,'DET'],[/golden/,'GSW'],[/houston/,'HOU'],[/indiana/,'IND'],
  [/clippers/,'LAC'],[/lakers/,'LAL'],[/memphis/,'MEM'],[/miami/,'MIA'],
  [/milwaukee/,'MIL'],[/minnesota/,'MIN'],[/new\s*orleans|pelicans/,'NOP'],
  [/new\s*york|knicks/,'NYK'],[/oklahoma|thunder/,'OKC'],[/orlando/,'ORL'],
  [/philadelphia|76ers|sixers/,'PHI'],[/phoenix/,'PHX'],[/portland/,'POR'],
  [/sacramento/,'SAC'],[/san\s*antonio|spurs/,'SAS'],[/toronto/,'TOR'],
  [/utah|jazz/,'UTA'],[/washington|wizards/,'WAS']
];
function teamAbbrFromName(name){
  const n=(name||'').toLowerCase().replace(/[.]/g,'');
  for(const[re,code]of TEAM_NAME_MAP)if(re.test(n))return code;
  return null;
}
function teamBadge(code){
  const c=TEAM_COLORS[code]||{bg:'#8a8f9c',fg:'#fff'};
  return `<span class="tbadge" style="background:${c.bg};color:${c.fg}">${esc(code||'—')}</span>`;
}
function jerseyIcon(teamAbbr,num){
  const c=TEAM_COLORS[(teamAbbr||'').trim().toUpperCase()]||{bg:'#8a8f9c',fg:'#fff'};
  const n=(num!=null&&num!=='')?String(num):'';
  return `<svg xmlns="http://www.w3.org/2000/svg" class="jersey" viewBox="0 0 32 32" width="36" height="36" aria-hidden="true" focusable="false">
    <circle cx="16" cy="16" r="15" fill="#eef0f5" stroke="#cfd3df" stroke-width="1"/>
    <path d="M16 5.8 C14.6 5.8 14.1 7.3 12.3 7.5 C9.9 7.8 7.6 9.1 7.6 11.3 C7.6 12.1 7.9 12.7 8.5 13.1 C9.3 13.7 10.1 13.5 10.8 12.9 L10.8 24.3 C10.8 25.3 11.6 26.1 12.6 26.1 L19.4 26.1 C20.4 26.1 21.2 25.3 21.2 24.3 L21.2 12.9 C21.9 13.5 22.7 13.7 23.5 13.1 C24.1 12.7 24.4 12.1 24.4 11.3 C24.4 9.1 22.1 7.8 19.7 7.5 C17.9 7.3 17.4 5.8 16 5.8 Z"
      fill="${c.bg}" stroke="rgba(0,0,0,.2)" stroke-width="0.6" stroke-linejoin="round"/>
    <path d="M12.6 7.9 C13.6 9.6 18.4 9.6 19.4 7.9" stroke="${c.fg}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    ${n?`<text x="16" y="20.1" font-size="6.4" font-weight="800" font-family="Roboto,system-ui,sans-serif" text-anchor="middle" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width="0.6" paint-order="stroke" stroke-linejoin="round">${esc(n)}</text>`:''}
  </svg>`;
}
function coachIcon(teamAbbr){
  const c=TEAM_COLORS[(teamAbbr||'').trim().toUpperCase()]||{bg:'#8a8f9c',fg:'#fff'};
  return `<svg xmlns="http://www.w3.org/2000/svg" class="jersey" viewBox="0 0 32 32" width="36" height="36" aria-hidden="true" focusable="false">
    <circle cx="16" cy="16" r="15" fill="#eef0f5" stroke="#cfd3df" stroke-width="1"/>
    <path d="M16 5.8 C14.6 5.8 14.1 7.3 12.3 7.5 C9.9 7.8 7.6 9.1 7.6 11.3 C7.6 12.1 7.9 12.7 8.5 13.1 C9.3 13.7 10.1 13.5 10.8 12.9 L10.8 24.3 C10.8 25.3 11.6 26.1 12.6 26.1 L19.4 26.1 C20.4 26.1 21.2 25.3 21.2 24.3 L21.2 12.9 C21.9 13.5 22.7 13.7 23.5 13.1 C24.1 12.7 24.4 12.1 24.4 11.3 C24.4 9.1 22.1 7.8 19.7 7.5 C17.9 7.3 17.4 5.8 16 5.8 Z"
      fill="#ffffff" stroke="rgba(0,0,0,.18)" stroke-width="0.6" stroke-linejoin="round"/>
    <path d="M16 6.3 L11.1 8.5 L14.4 12.1 Z" fill="#fbfcfe" stroke="rgba(0,0,0,.25)" stroke-width="0.45" stroke-linejoin="round"/>
    <path d="M16 6.3 L20.9 8.5 L17.6 12.1 Z" fill="#e7e9ef" stroke="rgba(0,0,0,.3)" stroke-width="0.45" stroke-linejoin="round"/>
    <path d="M14.4 8.5 L17.6 8.5 L18.1 11.5 L13.9 11.5 Z" fill="${c.bg}" stroke="rgba(0,0,0,.35)" stroke-width="0.45" stroke-linejoin="round"/>
    <path d="M14.1 11.5 L17.9 11.5 L17.2 20.6 L16 22.6 L14.8 20.6 Z" fill="${c.bg}" stroke="rgba(0,0,0,.35)" stroke-width="0.45" stroke-linejoin="round"/>
  </svg>`;
}
/* ---------- condizione fisica: croce rossa (out, doubtful), gialla (questionable, GTD), verde (probable) ----------
   Si parte dall'injury report; se per un giocatore c'è una notizia più recente vale quella
   («gioca» toglie la croce). Le notizie arrivano ogni minuto, e almeno ogni minuto si ricalcola */
const CR_ORE={R:36,Y:36,G:36},CR_FINESTRA=72; // per quante ore vale l'ultima notizia, se non nomina una partita
// «gioca» vale 20 ore se il report dice «in dubbio» (la partita dopo può esserlo di nuovo), 36 negli altri casi;
// «non è più nell'injury report» vale tutta la finestra
const CR_COL={R:'#e5383b',Y:'#f2b200',G:'#1fa947'};
const CR_R={c:'R',et:'Out'},CR_D={c:'R',et:'Doubtful'},CR_Y={c:'Y',et:'Questionable / GTD'},CR_G={c:'G',et:'Probable'},CR_P={c:'P',et:'Gioca'},CR_FUORI={c:'P',et:'Gioca',ore:48},CR_USCITO={c:'Y',et:'Questionable / GTD',uscito:true},CR_FORSE={c:'Y',et:'Questionable / GTD',debole:true};
const CR_QUANDO='(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight|today|tomorrow|vs\\.?|versus|against)';
// cosa dice un titolo (in inglese) sulla presenza del giocatore; null se non ne parla
function crTitolo(titolo){
  let s=' '+String(titolo||'').toLowerCase().replace(/[’‘]/g,"'").replace(/\s+/g,' ')+' ';
  // modi di dire con «out», e assenze passate: non dicono niente sulla prossima partita
  s=s.replace(/\b(?:come|came|comes|coming|figure[sd]?|pull(?:s|ed)?|carr(?:y|ies|ied)|knock(?:s|ed)?|shut(?:s|ting)?|point(?:s|ed)?|lash(?:es|ed)?|speak(?:s)?|spoke|burst(?:s)?|break(?:s)?|broke|check(?:s|ed)?|work(?:s|ed)?|hold(?:s)?|held|sold|stand(?:s)?|stood|step(?:s|ped)?|sort(?:s|ed)?|find(?:s)?|found|blow(?:s)?|blew) (?:\w+ )?out\b/g,' ')
    .replace(/\b(?:after|since) (?:missing|being sidelined|sitting out|being out)[^,;.]*/g,' ')
    .replace(/\bfrom (?:questionable|doubtful|probable|out|available)\b/g,' ')
    .replace(/\breturn(?:s|ed|ing)? to (?:practice|workouts?|the bench|contact|the team)\b/g,' ');
  const ha=re=>re.test(s);
  if(ha(/\b(?:won't|will not) return (?:this season|until|before|in \d)/))return CR_R;
  // esce dalla partita in corso: per la prossima è in dubbio
  if(ha(/\b(?:won't|will not|not expected to|unlikely to) return\b|\bquestionable to return\b|\b(?:rest|remainder) of (?:the |\w+'s )?(?:game|contest|matchup|first half|night)\b|\b(?:leaves|leaving|exits|exited|departs|departed)\b[^.]*\b(?:game|contest|win|loss|early|injury)\b|\bleft (?:the |\w+'s )?(?:game|contest|win|loss)\b|\bleft early\b/))return CR_USCITO;
  if(ha(/\b(?:out of the starting (?:lineup|five)|coming off the bench|come off the bench)\b/))return CR_P;
  if(ha(/\boff the injury report\b|\bremoved from the injury report\b|\bnot (?:listed )?on the (?:\w+ )?injury report\b|\bno injury designation\b/))return CR_FUORI;
  if(ha(/\bdoubtful\b/))return CR_D;
  if(ha(/\bquestionable\b|\bgame[- ]time (?:decision|call)\b|\bgtd\b/))return CR_Y;
  if(ha(/\bprobable\b/))return CR_G;
  if(ha(/\b(?:won't|will not|not expected to|not going to|unlikely to) (?:play|start|suit up|be available|be in the lineup)\b|\bnot playing\b|\b(?:isn't|not|won't be) available\b/))return CR_R;
  if(ha(new RegExp('\\b(?:expected|likely|on track|slated|set|trending|expects) (?:to )?(?:play|start|suit up|return to (?:the )?(?:starting )?(?:lineup|action)|return (?:on )?'+CR_QUANDO+')')))return CR_G;
  if(ha(/\b(?:could|may|might) miss\b(?!.*\b(?:weeks|months|season)\b)/))return CR_FORSE;
  if(ha(/\b(?:ruled out|will be out|is out|are out|listed (?:as )?out|to out|still out|remains out|sits out|sit out|sitting out|will sit|sidelined|season-ending)\b/)
    ||ha(new RegExp('\\bout (?:for|until|indefinitely|at least|with|'+CR_QUANDO+'|\\d)'))
    ||ha(/\bout(?=\s*(?:[,;:.)]|$))/)
    ||ha(/\b(?:will|to|should|expected to|set to|likely to|going to|could|may|might) miss\b(?!\w)(?! (?:practice|shootaround))/)
    ||ha(/\bmiss(?:es)? (?:at least |about |around |up to |the next |the |several |multiple |some |more |a few |a )*(?:(?:\d+(?:-\d+)?|one|two|three|four|five|six) )?(?:more )?(?:games?|weeks?|months?|season)\b/)
    ||ha(/\b(?:undergo(?:es|ing)?|will have|to have|underwent) (?:\w+ ){0,3}surgery\b|\btorn (?:acl|achilles|mcl|meniscus|labrum|ligament|biceps|hamstring)\b|\bre-?evaluated in\b|\b(?:expected|could|should|will|likely) (?:to )?return (?:in|next) /))return CR_R;
  if(ha(/\b(?:is|are) (?:now )?available\b|\bupgraded to available\b|\bcleared (?:to play|to return|for)\b|\bwill (?:play|start|suit up|be available|be in the (?:starting )?lineup|return)\b|\b(?:is|are) (?:playing|starting)\b|\breturns\b|\bin (?:his )?return\b|\breturn(?:s|ed) (?:from|after)\b|\bback in (?:the )?(?:starting )?lineup\b|\bmakes? (?:his )?(?:season )?debut\b/)
    ||ha(new RegExp('\\bavailable (?:for|to play|to return|on|'+CR_QUANDO+')')))return CR_P;
  if(ha(/\bday[- ]to[- ]day\b|\b(?:could|may|might) (?:return|sit|play)\b|\buncertain\b|\bin doubt\b/))return CR_FORSE;
  return null;
}
// lo stato scritto nell'injury report
function crDaReport(testo){
  const s=String(testo||'').toLowerCase();
  if(/doubtful/.test(s))return CR_D;
  if(/questionable|game.?time|\bgtd\b|day.?to.?day/.test(s))return CR_Y;
  if(/probable/.test(s))return CR_G;
  if(/available|cleared/.test(s))return null;
  if(/\bout\b|sidelined|miss|suspend|injured reserve|\bir\b/.test(s))return CR_R;
  return CR_Y;
}
const crGiornoUSA=ms=>new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(ms);
// «Mon, Dec 28» → 2026-12-28: l'anno si ricava da quando è stato letto il report
function crGiornoReport(testo,letto){
  const m=/([A-Za-z]{3}) (\d{1,2})\s*$/.exec(String(testo||'').trim());if(!m)return'';
  const mese='jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').indexOf(m[1].toLowerCase());if(mese<0)return'';
  const r=new Date(Date.parse(letto)||Date.now());let d=Date.UTC(r.getUTCFullYear(),mese,+m[2]);
  if(d>r.getTime()+2*864e5)d=Date.UTC(r.getUTCFullYear()-1,mese,+m[2]);
  return new Date(d).toISOString().slice(0,10);
}
// «is out for Wednesday's game»: la notizia vale fino alla fine di quella partita (0 se non ne nomina una)
function crFineGara(titolo,t){
  const m=/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|tonight)(?:['’]s)? (?:game|matchup|contest)\b|\b(tonight)\b/i.exec(titolo);
  if(!m)return 0;
  const parola=(m[1]||m[2]).toLowerCase();
  let g=Date.parse(crGiornoUSA(t));
  if(parola!=='tonight'){
    let d=('sunday monday tuesday wednesday thursday friday saturday'.split(' ').indexOf(parola)-new Date(g).getUTCDay()+7)%7;
    g+=(d===6?-1:d)*864e5;
  }
  return g+864e5+8*36e5; // la mattina dopo: a quell'ora le partite sono finite
}
// le parole di un nome o di un titolo, senza accenti né segni: «De’Aaron Fox» → deaaron, fox
const crParole=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/đ/g,'d').replace(/ł/g,'l').replace(/ø/g,'o').replace(/['’.]/g,'').split(/[^a-z0-9]+/).filter(Boolean);
const crSenzaSuffisso=n=>String(n).trim().replace(/\s+(jr|sr|ii|iii|iv|v)\.?$/i,'');
// di chi parla una notizia e cosa dice di ciascuno. Con più giocatori e frasi diverse, vale la sua
function crDaNotizia(x,indice){
  if(x.f==='rw')return[]; // di RotoWire si mostrano solo titolo, ora e collegamento: le croci non ne dipendono
  const titolo=String(x.h||''),parole=crParole(titolo),citati=new Map();
  parole.forEach((w,i)=>(indice.get(w)||[]).forEach(g=>{if(g.parole.every((p,j)=>parole[i+j]===p))citati.set(g.k,g.parole[g.parole.length-1])}));
  (x.f==='ts'?(x.pp||[]):(x.p?[x.p]:[])).forEach(n=>{const k=faKey(n),p=crParole(crSenzaSuffisso(n));if(p.length&&!citati.has(k))citati.set(k,p[p.length-1])});
  if(!citati.size)return[];
  const tutto=crTitolo(titolo);
  const pezzi=titolo.split(x.f==='ts'?/;|,| but | while | as | with | and (?=[A-Z])/:/;| but | while |, (?=[A-Z][^,]* (?:is|are|will|won't|remains?) )/);
  const diversi=new Set(pezzi.map(crTitolo).filter(Boolean).map(s=>s.et)).size>1;
  return[...citati].map(([k,cognome])=>{
    // nei titoli di theScore con più giocatori conta solo la frase col suo cognome
    const suo=diversi||(x.f==='ts'&&citati.size>1);
    if(!suo)return[k,tutto];
    const pezzo=pezzi.find(p=>crParole(p).includes(cognome));
    return[k,pezzo?crTitolo(pezzo):null];
  }).filter(v=>v[1]);
}
/* mette insieme tutto: report {list,at}, notizie, giocatori conosciuti → Map(chiave → {c,et}) */
function crStati(report,notizie,nomi,ora){
  const indice=new Map();
  nomi.forEach(n=>{const parole=crParole(crSenzaSuffisso(n));if(parole.length<2)return;const l=indice.get(parole[0])||[];l.push({k:faKey(n),parole});indice.set(parole[0],l)});
  const rep=new Map();
  (report.list||[]).forEach(v=>{const k=faKey(v.player||'');if(!k||rep.has(k))return;const s=crDaReport(v.status);if(s)rep.set(k,{...s,giorno:crGiornoReport(v.updated,report.at)})});
  const ultima=new Map();
  notizie.forEach(x=>{
    const t=Date.parse(x.t),ore=(ora-t)/36e5;if(!t||x.tipo==='Recap'||ore>CR_FINESTRA)return;
    const fine=crFineGara(x.h,t);
    crDaNotizia(x,indice).forEach(([k,s])=>{const p=ultima.get(k);if(!p||t>p.t||(t===p.t&&p.debole))ultima.set(k,{...s,t,fine:s.uscito?0:fine})});
  });
  const stati=new Map();
  new Set([...rep.keys(),...ultima.keys()]).forEach(k=>{
    const r=rep.get(k)||null;let n=ultima.get(k)||null;
    const ore=n&&(n.c==='P'?n.ore||(r&&r.c==='Y'?20:36):CR_ORE[n.c]);
    // chi era «out» per una partita già finita non lo è per forza per la prossima: torna il report.
    // Fa eccezione «gioca» contro un report che lo dà ancora fuori da prima: è il report a essere indietro
    const conGara=n&&n.fine&&!(n.c==='P'&&(n.ore||(r&&r.c==='R')));
    if(n&&(conGara?ora>n.fine:(ora-n.t)/36e5>ore))n=null; // notizia scaduta: resta il report
    let s=r;
    if(n&&n.debole)s=r||n; // «day-to-day», «could return»: valgono solo se il report non dice altro
    else if(n&&!(r&&r.giorno&&r.giorno>crGiornoUSA(n.t)))s=n.c==='P'?null:n; // il report aggiornato dopo vince
    if(s)stati.set(k,{c:s.c,et:s.et});
  });
  return stati;
}
/* fine condizione fisica: regole */
const SALUTE=window.FANTA&&window.FANTA.salute; // le notizie salvate nel database
let INF=(typeof INJ_LIVE==='object'&&INJ_LIVE)||null; // l'ultimo injury report del server
let SEGNALI=new Map(),crFirma='';
const crNotizie=new Map(); // id -> notizia degli ultimi tre giorni
// theScore non è più una fonte: le sue notizie già salvate restano nel database ma non si usano
function daMostrare(x){return x.f!=='ts'}
function crSvg(s){
  return`<span class="croce c-${s.c}" role="img" aria-label="${s.et}" title="${s.et}"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="7.7" fill="#fff"/><path d="M6.1 2.5h3.8v3.6h3.6v3.8H9.9v3.6H6.1V9.9H2.5V6.1h3.6z" fill="${CR_COL[s.c]}" stroke="rgba(0,0,0,.3)" stroke-width=".5"/></svg></span>`;
}
// il posto della croce accanto a un giocatore: vuoto se sta bene, si riempie senza ridisegnare la pagina
const crDentro=k=>{const s=SEGNALI.get(k);return s?crSvg(s):''};
const croce=nome=>{if(!nome)return'';const k=faKey(nome);return`<span class="croce-posto" data-croce="${esc(k)}">${crDentro(k)}</span>`};
const conCroce=(icona,nome)=>`<span class="mw">${icona}${croce(nome)}</span>`;
// il report più recente tra quello dei dati di lega (anche incollato a mano) e quello del server
function crReport(){
  const a=Date.parse(S.injuriesUpdatedISO)||0,b=Date.parse(INF&&INF.updated)||0;
  return INF&&b>=a?{list:INF.list||[],at:INF.updated}:{list:S.injuries||[],at:S.injuriesUpdatedISO};
}
// il report del server entra anche nella scheda Infortuni, se è più nuovo di quello che c'è
function crAllineaReport(){
  if(!INF||!INF.updated||!(Date.parse(INF.updated)>(Date.parse(S.injuriesUpdatedISO)||0)))return false;
  S.injuries=INF.list||[];S.injuriesUpdatedISO=INF.updated;S.injuriesAuto=true;
  S.injuriesUpdated=new Date(INF.updated).toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'});
  return true;
}
function crCalcola(){
  const nomi=[];
  Object.values(S.rose||{}).forEach(r=>r.forEach(p=>{if(p.s!=='COACH')nomi.push(p.n)}));
  faList().forEach(e=>nomi.push(e.n));
  const nuovi=crStati(crReport(),[...crNotizie.values(),...((NEWS&&NEWS.items)||[])],nomi,Date.now());
  const firma=[...nuovi].map(([k,s])=>k+':'+s.et).sort().join('|');
  if(firma===crFirma)return;
  crFirma=firma;SEGNALI=nuovi;
  document.querySelectorAll('[data-croce]').forEach(e=>{e.innerHTML=crDentro(e.dataset.croce)});
  aggiornaScelta();
}
let crLetto=0,crInCorso=false;
async function crLeggi(){ // le notizie nuove (la prima volta: tutte quelle degli ultimi tre giorni), poi i conti
  if(SALUTE&&!crInCorso){
    crInCorso=true;
    try{
      const limite=Date.now()-CR_FINESTRA*36e5,dal=Math.max(limite,crLetto?crLetto-3*36e5:0);
      const righe=await SALUTE.notizie(new Date(dal).toISOString());
      (righe||[]).filter(daMostrare).forEach(x=>{crNotizie.set(x.id,x);crLetto=Math.max(crLetto,Date.parse(x.t)||0)});
      crNotizie.forEach((x,id)=>{if(Date.parse(x.t)<limite)crNotizie.delete(id)});
    }catch(e){} // senza rete restano le croci di prima
    crInCorso=false;
  }
  crCalcola();
}
/* fine condizione fisica */
function parseNumbers(text){
  const lines=String(text).replace(/\r\n?/g,'\n').split('\n').map(l=>l.trim()).filter(Boolean);
  const warn=[];let applied=0;
  const allEntries=[];
  Object.keys(S.rose||{}).forEach(team=>{(S.rose[team]||[]).forEach(p=>{if(p.s!=='COACH')allEntries.push(p)})});
  lines.forEach(l=>{
    const f=splitCsvLine(l);
    if(f.length<2)return;
    if(/^squadra$/i.test(f[0])&&/^giocatore/i.test(f[1]||''))return;
    let player,numRaw;
    if(f.length>=3){player=f[1];numRaw=f[2]}else{player=f[0];numRaw=f[1]}
    const numClean=String(numRaw||'').trim().replace(/^#/,'');
    if(!player||!/^\d{1,2}$/.test(numClean)){warn.push('Riga non riconosciuta: "'+l+'"');return}
    let hit=allEntries.find(p=>norm(p.n)===norm(player));
    if(!hit)hit=allEntries.find(p=>norm(p.n).includes(norm(player))||norm(player).includes(norm(p.n)));
    if(!hit){warn.push('Giocatore non trovato in nessuna rosa: "'+player+'"');return}
    hit.num=numClean;applied++;
  });
  return{applied,warn};
}
/* ---------- import da nba.com/players (incolla pagina intera) ---------- */
const NBA_TEAM_CODES=new Set(['ATL','BOS','BKN','BRK','CHA','CHI','CLE','DAL','DEN','DET','GSW','HOU','IND','LAC','LAL','MEM','MIA','MIL','MIN','NOP','NYK','OKC','ORL','PHI','PHX','POR','SAC','SAS','TOR','UTA','WAS','NYL']);
const TEAM_ALIAS={BKN:'BRK'};
function teamAliasNorm(ab){const u=(ab||'').trim().toUpperCase();return TEAM_ALIAS[u]||u}
function looksLikeNbaRosterText(text){return /\sHeadshot\b/.test(text)}
function parseNbaRoster(text){
  const lines=String(text).replace(/\r\n?/g,'\n').split('\n');
  const POS_RE=/^(C|F|G|C-F|F-C|F-G|G-F|G-C|C-G)$/i;
  const out=[];
  for(let i=0;i<lines.length;i++){
    const l=lines[i].trim();
    const m=l.match(/^(.+?)\s+Headshot$/);
    if(!m)continue;
    const fullName=m[1].trim();
    let dataLine=null;
    for(let j=i+1;j<Math.min(i+10,lines.length);j++){
      if(/\sHeadshot$/.test(lines[j].trim()))break;
      if(lines[j].includes('\t')){dataLine=lines[j];break}
    }
    if(!dataLine)continue;
    const f=dataLine.split('\t').map(s=>s.trim());
    const hIdx=f.findIndex(x=>/^\d{1,2}-\d{1,2}$/.test(x));
    if(hIdx<0)continue;
    const position=f[hIdx-1]||'';
    if(!POS_RE.test(position))continue;
    const c2=hIdx-2>=0?f[hIdx-2]:'';
    const c3=hIdx-3>=0?f[hIdx-3]:'';
    let team='',number='';
    if(c3&&NBA_TEAM_CODES.has(c3.toUpperCase())){team=c3.toUpperCase();number=/^\d{1,2}$/.test(c2)?c2:''}
    else if(c2&&NBA_TEAM_CODES.has(c2.toUpperCase())){team=c2.toUpperCase();number=''}
    else if(/^\d{1,2}$/.test(c2)){number=c2}
    out.push({name:fullName,team,number});
  }
  return out;
}
function applyNbaRoster(text){
  const entries=parseNbaRoster(text);
  const allEntries=[];
  Object.keys(S.rose||{}).forEach(team=>{(S.rose[team]||[]).forEach(p=>{if(p.s!=='COACH')allEntries.push(p)})});
  let appliedNums=0;const mismatches=[];
  entries.forEach(e=>{
    let hit=allEntries.find(p=>norm(p.n)===norm(e.name));
    if(!hit)hit=allEntries.find(p=>norm(p.n).includes(norm(e.name))||norm(e.name).includes(norm(p.n)));
    if(!hit)return;
    if(e.number){hit.num=e.number;appliedNums++}
    if(e.team){
      const oldT=(hit.t||'').trim();
      if(oldT&&teamAliasNorm(oldT)!==teamAliasNorm(e.team)){
        mismatches.push(hit.n+': in rosa risulta '+oldT+', su nba.com/players risulta '+e.team);
      }
    }
  });
  return{entriesFound:entries.length,appliedNums,mismatches};
}
function pForm(x,isNew){
  return `<div class="pform"><label class="eyebrow" for="rp-n">Nome</label><input id="rp-n" value="${esc(x.n||'')}" autocomplete="off">
  <div class="g2"><div><label class="eyebrow" for="rp-s">Ruolo</label><select id="rp-s">${SECS.map(([k,,r])=>`<option value="${k}" ${x.s===k?'selected':''}>${r}</option>`).join('')}</select></div>
  <div><label class="eyebrow" for="rp-t">Squadra NBA</label><input id="rp-t" value="${esc((x.t||'').trim())}" maxlength="4" autocomplete="off"></div>
  <div><label class="eyebrow" for="rp-p">Prezzo</label><input id="rp-p" type="number" inputmode="numeric" value="${x.p??''}"></div></div>
  <div class="row" style="margin-top:10px"><button class="primary grow" id="saveP">${isNew?'Aggiungi':'Salva'}</button>${isNew?'':'<button class="danger" id="delP">Elimina</button>'}<button id="cancelP">Annulla</button></div></div>`;
}
function viewRose(){
  const t=S.teams[ui.teamR];const r=S.rose[t.name]||(S.rose[t.name]=[]);
  const chips=`<div class="chips">${S.teams.map((x,i)=>`<button class="chip" data-teamr="${i}" aria-pressed="${i===ui.teamR}">${esc(x.name)}</button>`).join('')}</div>`;
  const spent=r.reduce((a,x)=>a+(Number(x.p)||0),0);
  const cred=S.credits[t.name];
  const mod=AUTH.isOwner&&ui.editRose;
  const netti=sospesi(),arrivo=x=>{const v=netti.get(norm(x.n));return v&&v.a===t.name?` · in formazione dalla giornata ${S.giornata+1}`:''};
  const body=SECS.map(([k,l])=>{const rows=r.map((x,ix)=>[x,ix]).filter(([x])=>x.s===k).sort((a,b)=>byName(a[0],b[0]));return rows.length?`<div class="grp eyebrow">${l}</div>`+rows.map(([x,ix])=>
    mod&&ui.editP===ix?pForm(x,false):`<div class="slot"><div style="min-width:0"><div class="nm">${x.s==='COACH'?coachIcon(x.t):jerseyIcon(x.t,x.num)}${esc(x.n)}</div><div class="det">${esc((x.t||'').trim())||'—'}${arrivo(x)}</div></div>
    <div class="row" style="flex-wrap:nowrap"><div class="pts num" style="font-size:16px">${x.p??''}</div>${mod?`<button data-editp="${ix}" aria-label="Modifica ${esc(x.n)}">Modifica</button>`:''}</div></div>`).join(''):''}).join('');
  const numOpen=ui.numMsg?' open':'';
  const numHtml=`<details class="card lineupBox"${numOpen}>
    <summary>Numeri di maglia (per le iconcine casacca)</summary>
    <p class="sub" style="margin-top:10px">Vai su <code>nba.com/players</code>, seleziona tutta la pagina (Ctrl/Cmd+A), copia e incolla qui: riconosco automaticamente giocatore, squadra e numero, aggiorno i numeri delle vostre rose e segnalo se la squadra NBA non corrisponde a quella salvata (senza correggerla da solo). In alternativa va bene anche un elenco scritto a mano, una riga per giocatore: <code>SquadraNBA,Giocatore,Numero</code> (o solo <code>Giocatore,Numero</code>).</p>
    <textarea id="numPaste" placeholder="Incolla qui l'elenco numeri di maglia…" aria-label="Numeri di maglia da incollare">${esc(ui.numPaste||'')}</textarea>
    <div class="row" style="margin-top:8px"><button class="primary grow" id="applyNumbers">Importa numeri</button></div>
    ${ui.numMsg?`<div class="status" style="white-space:pre-line">${esc(ui.numMsg)}</div>`:''}
  </details>`;
  return (AUTH.isOwner?numHtml:'')+chips+`<section class="card"><div class="row"><h2 class="grow">${esc(t.name)}</h2><button id="exRose" aria-label="Esporta immagine">Immagine</button>${AUTH.isOwner?`<button id="editRose" class="${mod?'primary':''}">${mod?'Fatto':'Modifica rosa'}</button>`:''}</div>
    <p class="sub" style="margin-top:6px;display:flex;align-items:center;gap:6px;flex-wrap:wrap">${r.length} in rosa · ${spent} crediti spesi ·
      ${mod?`<span style="display:inline-flex;align-items:center;gap:6px">residui <input type="number" inputmode="numeric" style="width:70px;padding:4px 8px" data-cred="${esc(t.name)}" value="${cred??''}" aria-label="Crediti residui ${esc(t.name)}"></span>`:(cred!=null?cred+' residui':'')}</p>${body}
    ${mod?(ui.editP==='new'?`<div class="grp eyebrow">Nuovo giocatore</div>`+pForm({s:'GUARDIE'},true):`<div style="margin-top:12px"><button id="addP" class="primary">Aggiungi giocatore</button></div>`):''}
  </section>`;
}

/* ---------- esportazione immagini ---------- */
const CV={bg:'#0f1117',card:'#1a1d26',ink:'#f2f3f7',mut:'#9ea4b8',line:'#2b2f3c',acc:'#f5791f',good:'#3ccf9b',bad:'#ff6b7b',hdrInk:'#f4f5fa',hdrMut:'#9ea4b8'};
async function fonts(){try{await Promise.all(['900 20px Roboto','700 20px Roboto','500 16px Roboto','400 16px Roboto'].map(f=>document.fonts.load(f)))}catch(e){}}
const jkey=(t,n)=>(t||'').trim().toUpperCase()+'#'+(n||'');
const ckey=t=>'COACH#'+(t||'').trim().toUpperCase();
const jerseyImgCache=new Map();
function loadJerseyImage(teamAbbr,num){
  const key=jkey(teamAbbr,num);
  if(!jerseyImgCache.has(key)){
    const svg=jerseyIcon(teamAbbr,num).replace('width="36" height="36"','width="96" height="96"');
    const url='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(svg)));
    jerseyImgCache.set(key,new Promise(res=>{
      const im=new Image();
      im.onload=()=>res(im);
      im.onerror=()=>res(null);
      im.src=url;
    }));
  }
  return jerseyImgCache.get(key);
}
const coachImgCache=new Map();
function loadCoachImage(teamAbbr){
  const key=(teamAbbr||'').trim().toUpperCase();
  if(!coachImgCache.has(key)){
    const svg=coachIcon(teamAbbr).replace('width="36" height="36"','width="96" height="96"');
    const url='data:image/svg+xml;base64,'+btoa(unescape(encodeURIComponent(svg)));
    coachImgCache.set(key,new Promise(res=>{
      const im=new Image();
      im.onload=()=>res(im);
      im.onerror=()=>res(null);
      im.src=url;
    }));
  }
  return coachImgCache.get(key);
}
async function jerseysFor(rows,roster){
  const map={};
  rows.forEach(r=>{
    const rp=roster.find(x=>norm(x.n)===norm(r.name));
    r.jt=rp&&rp.t;
    if(r.kind!=='coach')r.jn=rp&&rp.num;
  });
  const keys=[...new Set(rows.filter(r=>r.kind!=='coach').map(r=>jkey(r.jt,r.jn)))];
  const ckeys=[...new Set(rows.filter(r=>r.kind==='coach').map(r=>ckey(r.jt)))];
  await Promise.all(keys.map(async k=>{map[k]=await loadJerseyImage(...k.split('#'))}));
  await Promise.all(ckeys.map(async k=>{map[k]=await loadCoachImage(k.slice(6))}));
  return map;
}
const FD='"Roboto",system-ui,sans-serif',FB='"Roboto",system-ui,sans-serif';
function mk(w,h){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);x.fillStyle=CV.bg;x.fillRect(0,0,w,h);x.textBaseline='middle';return[c,x]}
function txt(x,s,px,py,font,color,align){x.font=font;x.fillStyle=color;x.textAlign=align||'left';x.fillText(s,px,py)}
function fit(x,s,maxW,font){x.font=font;while(s.length>3&&x.measureText(s).width>maxW)s=s.slice(0,-2);return s}
function teamBlock(x,t,ct,X,Y,W,jerseyImgs){
  const vuota=ct.rows.every(r=>!r.name);
  const rh=28,hh=44,n=vuota?1:ct.rows.length,H=hh+n*rh+10;
  x.fillStyle=CV.card;x.strokeStyle=CV.line;x.lineWidth=1;x.beginPath();x.roundRect(X,Y,W,H,12);x.fill();x.stroke();
  txt(x,t.name,X+16,Y+hh/2,'700 20px '+FD,CV.ink);
  txt(x,fmt(ct.total),X+W-16,Y+hh/2,'700 22px '+FD,CV.acc,'right');
  x.strokeStyle=CV.acc;x.lineWidth=2;x.beginPath();x.moveTo(X+16,Y+hh);x.lineTo(X+W-16,Y+hh);x.stroke();
  if(vuota){txt(x,'Formazione da inserire',X+16,Y+hh+8+rh/2,'500 15px '+FB,CV.mut);return H}
  ct.rows.forEach((r,i)=>{
    const y=Y+hh+8+i*rh+rh/2;
    const tag=r.kind==='cap'?'C':r.kind==='coach'?'ALL':r.kind==='ris'?'R':'';
    txt(x,tag,X+16,y,'700 11px '+FB,CV.acc);
    let nameX=X+46;
    if(jerseyImgs){
      const img=jerseyImgs[r.kind==='coach'?ckey(r.jt):jkey(r.jt,r.jn)];
      if(img&&r.name)x.drawImage(img,X+40,y-11,22,22);
      nameX=X+68;
    }
    const dim=!r.name||r.c.status==='dnp'||r.c.status==='missing';
    txt(x,fit(x,r.name||'da scegliere',W-120-(nameX-(X+46)),'500 15px '+FB),nameX,y,'500 15px '+FB,dim?CV.mut:CV.ink);
    const v=!r.name?'—':r.c.status==='dnp'?'n.e.':r.c.status==='missing'?'—':fmt(r.val);
    // in arancione i voti presi dalla diretta, col pallino se la partita è ancora in corso
    const vivo=r.c.live&&r.c.status!=='missing';
    txt(x,v,X+W-16,y,'600 15px '+FD,vivo?CV.acc:dim?CV.mut:r.val<0?CV.bad:CV.ink,'right');
    if(vivo&&r.c.inCorso){x.font='600 15px '+FD;x.fillStyle=CV.acc;x.beginPath();x.arc(X+W-16-x.measureText(v).width-8,y,3.5,0,2*Math.PI);x.fill()}
    if(r.c.bonus)txt(x,'+'+r.c.bonus,X+W-70,y,'600 11px '+FB,CV.good,'right');
  });
  return H;
}
async function imgVoti(only,stretta,vivo){
  await fonts();
  const teams=only!=null?[only]:S.teams.map((_,i)=>i);
  const una=only!=null||stretta;
  const cols=una?1:2,W=1080,gap=stretta?12:16,pad=stretta?12:24,bw=(W-pad*2-gap*(cols-1))/cols;
  const cts=teams.map(i=>calcTeam(S.teams[i],vivo));
  const jerseyImgs={};
  await Promise.all(teams.map(async(ti,k)=>{
    Object.assign(jerseyImgs,await jerseysFor(cts[k].rows,rosaGiornata(S.teams[ti].name)));
  }));
  const bh=cts.map(c=>44+(c.rows.every(r=>!r.name)?1:c.rows.length)*28+10);
  const rowsN=Math.ceil(teams.length/cols);
  let H=pad+46;const ys=[];for(let r=0;r<rowsN;r++){let m=0;for(let c=0;c<cols;c++){const k=r*cols+c;if(k<teams.length)m=Math.max(m,bh[k])}ys.push(H);H+=m+gap}
  H+=pad-gap+10;
  const w=only!=null?560:stretta?420:W;const bw2=una?w-pad*2:bw;
  const [cv,x]=mk(w,H);
  txt(x,'FantaNBA · Voti giornata '+S.giornata,pad,pad+18,'700 '+(stretta?22:28)+'px '+FD,CV.hdrInk);
  const diretta=lvStato({rows:cts.flatMap(c=>c.rows)});
  if(diretta){
    const t=diretta==='live'?'LIVE':'provvisori',f='800 '+(stretta?12:15)+'px '+FB;
    txt(x,t,w-pad,pad+19,f,CV.acc,'right');
    if(diretta==='live'){x.font=f;x.fillStyle=CV.acc;x.beginPath();x.arc(w-pad-x.measureText(t).width-9,pad+18,4,0,2*Math.PI);x.fill()}
  }
  teams.forEach((ti,k)=>{teamBlock(x,S.teams[ti],cts[k],pad+(k%cols)*(bw2+gap),ys[Math.floor(k/cols)],bw2,jerseyImgs)});
  return cv;
}
const ROLE_TAG={COACH:'ALL',CENTRI:'C',ALI:'A',GUARDIE:'G'};
function rosterBlock(x,o,X,Y,W,jerseyImgs){
  const rh=28,hh=44,n=o.r.length,H=hh+n*rh+10;
  x.fillStyle=CV.card;x.strokeStyle=CV.line;x.lineWidth=1;x.beginPath();x.roundRect(X,Y,W,H,12);x.fill();x.stroke();
  txt(x,o.t.name,X+16,Y+hh/2,'700 20px '+FD,CV.ink);
  const spent=o.r.reduce((a,p)=>a+(Number(p.p)||0),0);
  const subtxt=o.cred!=null?spent+' spesi · '+o.cred+' residui':spent+' crediti';
  txt(x,fit(x,subtxt,W-150,'600 13px '+FB),X+W-16,Y+hh/2,'600 13px '+FB,CV.mut,'right');
  x.strokeStyle=CV.acc;x.lineWidth=2;x.beginPath();x.moveTo(X+16,Y+hh);x.lineTo(X+W-16,Y+hh);x.stroke();
  o.r.forEach((p,i)=>{
    const y=Y+hh+8+i*rh+rh/2;
    txt(x,ROLE_TAG[p.s]||'',X+16,y,'700 11px '+FB,CV.acc);
    let nameX=X+46;
    if(jerseyImgs){
      const img=jerseyImgs[p.s==='COACH'?ckey(p.t):jkey(p.t,p.num)];
      if(img)x.drawImage(img,X+40,y-11,22,22);
      nameX=X+68;
    }
    txt(x,fit(x,p.n,W-150-(nameX-(X+46)),'500 15px '+FB),nameX,y,'500 15px '+FB,CV.ink);
    if((p.t||'').trim())txt(x,p.t.trim(),X+W-86,y,'500 12px '+FB,CV.mut,'right');
    txt(x,p.p??'',X+W-16,y,'600 15px '+FD,CV.ink,'right');
  });
  return H;
}
async function imgRose(only){
  await fonts();
  const teams=only!=null?[only]:S.teams.map((_,i)=>i);
  const cols=only!=null?1:2,W=1080,gap=16,pad=24,bw=(W-pad*2-gap*(cols-1))/cols;
  const rosters=teams.map(i=>{
    const t=S.teams[i],r=S.rose[t.name]||[];
    const ordered=SECS.flatMap(([k])=>r.filter(p=>p.s===k).slice().sort(byName));
    return{t,r:ordered,cred:S.credits[t.name]};
  });
  const jerseyImgs={};
  const jkeys=[...new Set(rosters.flatMap(o=>o.r).filter(p=>p.s!=='COACH').map(p=>jkey(p.t,p.num)))];
  const ckeys=[...new Set(rosters.flatMap(o=>o.r).filter(p=>p.s==='COACH').map(p=>ckey(p.t)))];
  await Promise.all([
    ...jkeys.map(async k=>{jerseyImgs[k]=await loadJerseyImage(...k.split('#'))}),
    ...ckeys.map(async k=>{jerseyImgs[k]=await loadCoachImage(k.slice(6))})
  ]);
  const bh=rosters.map(o=>44+o.r.length*28+10);
  const rowsN=Math.ceil(teams.length/cols);
  let H=pad+70;const ys=[];for(let rr=0;rr<rowsN;rr++){let m=0;for(let c=0;c<cols;c++){const k=rr*cols+c;if(k<teams.length)m=Math.max(m,bh[k])}ys.push(H);H+=m+gap}
  H+=pad-gap+10;
  const w=only!=null?560:W;const bw2=only!=null?w-pad*2:bw;
  const [cv,x]=mk(w,H);
  txt(x,'FantaNBA · Rose',pad,pad+18,'700 28px '+FD,CV.hdrInk);
  txt(x,'ALL allenatore · C centro · A ala · G guardia',pad,pad+48,'400 13px '+FB,CV.hdrMut);
  rosters.forEach((o,k)=>{rosterBlock(x,o,pad+(k%cols)*(bw2+gap),ys[Math.floor(k/cols)],bw2,jerseyImgs)});
  return cv;
}
function projectedStandings(res){
  const proj=S.teams.map(t=>({name:t.name,pts:(Number(S.standings[t.name])||0)+res.find(r=>r.name===t.name).lp}));
  proj.forEach(r=>{r.rank=1+proj.filter(o=>o.pts>r.pts).length});
  return proj.sort((a,b)=>b.pts-a.pts);
}
async function imgClassifica(mode){
  await fonts();
  const res=dayResults().sort((a,b)=>b.total-a.total),W=1080,pad=24,rh=44;
  const dayLoaded=S.box.length>0;
  const showDay=mode!=='gen'&&dayLoaded,showGen=mode!=='day';
  const genRows=dayLoaded?projectedStandings(res):standingsList();
  const H=pad+70+(showDay?(8*rh+60):0)+(showGen?(8*rh+60):0)+pad;
  const [cv,x]=mk(W,H);let y=pad+18;
  const title=mode==='day'?'FantaNBA · Classifica giornata '+S.giornata
    :mode==='gen'?'FantaNBA · Classifica generale'
    :'FantaNBA · Classifiche';
  txt(x,title,pad,y,'700 28px '+FD,CV.hdrInk);y+=62;
  const section=(title,sub,rows)=>{
    txt(x,title,pad,y,'700 20px '+FD,CV.hdrInk);txt(x,sub,W-pad,y,'400 13px '+FB,CV.hdrMut,'right');y+=22;
    x.fillStyle=CV.card;x.strokeStyle=CV.line;x.beginPath();x.roundRect(pad,y,W-pad*2,rows.length*rh+8,12);x.fill();x.stroke();
    rows.forEach((r,i)=>{const cy=y+4+i*rh+rh/2;
      if(i)  {x.strokeStyle=CV.line;x.beginPath();x.moveTo(pad+16,cy-rh/2);x.lineTo(W-pad-16,cy-rh/2);x.stroke()}
      txt(x,String(r[0]),pad+36,cy,'700 18px '+FD,r[0]===1?CV.acc:CV.mut,'center');
      txt(x,r[1],pad+66,cy,'600 18px '+FB,CV.ink);
      if(r[3])txt(x,r[3],W-pad-150,cy,'600 14px '+FB,CV.good,'right');
      txt(x,r[2],W-pad-20,cy,'700 22px '+FD,CV.ink,'right')});
    y+=rows.length*rh+8+34;};
  if(showDay)section('Giornata '+S.giornata,'punti fantasy · punti classifica',res.map(r=>[r.rank,r.name,fmt(r.total),'+'+r.lp]));
  if(showGen)section('Classifica generale',dayLoaded?'Giornata '+S.giornata:'dopo la giornata '+(S.giornata-1),genRows.map(r=>[r.rank,r.name,String(r.pts),null]));
  return cv;
}
/* ---------- formazione a campo (solo immagine) ---------- */
function drawCourt(x,X,Y,W,H){
  x.save();
  x.beginPath();x.roundRect(X,Y,W,H,16);
  const legno=x.createLinearGradient(0,Y,0,Y+H);legno.addColorStop(0,'#3a2412');legno.addColorStop(1,'#24160c');
  x.fillStyle=legno;x.fill();
  x.clip();
  const cx=X+W/2;
  x.strokeStyle='rgba(245,121,31,.42)';x.lineWidth=2;
  const keyW=W*0.3,keyTop=Y-12,keyBot=Y+H*0.56;
  x.strokeRect(cx-keyW/2,keyTop,keyW,keyBot-keyTop);
  x.beginPath();x.arc(cx,keyBot,keyW/2,0,Math.PI,false);x.stroke();
  x.beginPath();x.arc(cx,Y-44,W*0.66,0.2*Math.PI,0.8*Math.PI,false);x.stroke();
  x.strokeStyle='rgba(245,121,31,.65)';x.lineWidth=2.4;
  x.beginPath();x.moveTo(cx-13,Y+1);x.lineTo(cx+13,Y+1);x.stroke();
  x.lineWidth=2.2;x.beginPath();x.arc(cx,Y+3,8,0,Math.PI,false);x.stroke();
  x.restore();
  x.strokeStyle=CV.line;x.lineWidth=1;x.beginPath();x.roundRect(X,Y,W,H,16);x.stroke();
}
function badge(x,cx,topY,icon,label,stat,isCap,big){
  const ICON=big?60:46,PILLH=big?24:20,GAP=big?6:5,STATH=big?32:26;
  const PILLFONT=(big?'800 14px ':'800 11.5px ')+FB;
  const STATFONT=(big?'800 15px ':'800 12px ')+FD;
  if(icon){
    x.drawImage(icon,cx-ICON/2,topY,ICON,ICON);
  }else{
    x.beginPath();x.arc(cx,topY+ICON/2,ICON/2-1,0,Math.PI*2);x.fillStyle='#eef0f5';x.fill();x.strokeStyle=CV.line;x.lineWidth=1.5;x.stroke();
  }
  if(isCap){
    const r=big?11:9,bx=cx+ICON/2-5,by=topY+r-3;
    x.beginPath();x.arc(bx,by,r,0,Math.PI*2);x.fillStyle=CV.acc;x.fill();x.strokeStyle='#fff';x.lineWidth=2;x.stroke();
    txt(x,'C',bx,by,'800 '+(big?12:10)+'px '+FB,'#1c0e02','center');
  }
  let y=topY+ICON+GAP;
  x.font=PILLFONT;
  const pw=Math.max(x.measureText(label).width+20,big?70:54);
  x.fillStyle=CV.bg;x.beginPath();x.roundRect(cx-pw/2,y,pw,PILLH,PILLH/2);x.fill();
  txt(x,label,cx,y+PILLH/2,PILLFONT,'#ffffff','center');
  y+=PILLH+GAP;
  const sw=big?112:92;
  x.fillStyle=CV.card;x.strokeStyle=CV.line;x.lineWidth=1;
  x.beginPath();x.roundRect(cx-sw/2,y,sw,STATH,10);x.fill();x.stroke();
  txt(x,stat.label,cx,y+STATH/2,STATFONT,stat.color,'center');
}
async function imgFormazione(ti){
  await fonts();
  const t=S.teams[ti],ct=calcTeam(t,true);
  const roster=rosaGiornata(t.name);
  const jerseyImgs=await jerseysFor(ct.rows,roster);
  const iconFor=r=>jerseyImgs[r.kind==='coach'?ckey(r.jt):jkey(r.jt,r.jn)];
  const roleOf=name=>{const rp=roster.find(x=>norm(x.n)===norm(name));return rp?({CENTRI:'C',ALI:'A',GUARDIE:'G'}[rp.s]||''):''};
  const statOf=r=>r.c.status==='dnp'?{label:'N.E.',color:CV.mut}:r.c.status==='missing'?{label:'—',color:CV.mut}:{label:fmt(r.val)+' FPT',color:r.c.live?CV.acc:r.val<0?CV.bad:CV.ink};
  const lbl=(pre,name)=>(pre?pre+' ':'')+(name?displaySurname(name):'—');
  const starters=ct.rows.slice(0,6);
  const coachRow=ct.rows.find(r=>r.kind==='coach');
  const bench=ct.rows.filter(r=>r.kind==='ris');

  const W=680,pad=24,headerH=66,BIG=128,SMALL=102,ROWGAP=28,COURTPAD=28;
  const courtH=BIG*3+ROWGAP*2+COURTPAD*2;
  const panH=20+26+10+SMALL+24+SMALL+20;
  const H=pad+headerH+courtH+16+panH+pad;
  const [cv,x]=mk(W,H);
  const innerW=W-pad*2;

  txt(x,t.name,pad,pad+18,'700 26px '+FD,CV.hdrInk);
  txt(x,'Formazione · Giornata '+S.giornata,pad,pad+42,'400 13px '+FB,CV.hdrMut);
  txt(x,fmt(ct.total),W-pad,pad+22,'700 26px '+FD,CV.acc,'right');
  const diretta=lvStato(ct);
  txt(x,diretta==='live'?'FPT in diretta':diretta?'FPT provvisori':'FPT totali',W-pad,pad+44,'400 12px '+FB,CV.hdrMut,'right');

  const Y=pad+headerH;
  drawCourt(x,pad,Y,innerW,courtH);
  let ry=Y+COURTPAD;
  badge(x,pad+innerW/2,ry,iconFor(starters[0]),lbl('C',starters[0].name),statOf(starters[0]),starters[0].kind==='cap',true);
  ry+=BIG+ROWGAP;
  const sideX=[pad+innerW*0.28,pad+innerW*0.72];
  [starters[1],starters[2]].forEach((r,i)=>badge(x,sideX[i],ry,iconFor(r),lbl('A',r.name),statOf(r),r.kind==='cap',true));
  ry+=BIG+ROWGAP;
  [starters[3],starters[4]].forEach((r,i)=>badge(x,sideX[i],ry,iconFor(r),lbl('G',r.name),statOf(r),r.kind==='cap',true));

  const PY=Y+courtH+16;
  x.fillStyle=CV.card;x.strokeStyle=CV.line;x.lineWidth=1;x.beginPath();x.roundRect(pad,PY,innerW,panH,16);x.fill();x.stroke();
  const slotW=innerW/5;
  txt(x,'Sesto uomo',pad+slotW/2,PY+33,'700 12px '+FB,CV.mut,'center');
  txt(x,'Panchina',pad+slotW*3,PY+33,'700 12px '+FB,CV.mut,'center');
  x.strokeStyle=CV.line;x.lineWidth=1;x.beginPath();x.moveTo(pad+slotW,PY+18);x.lineTo(pad+slotW,PY+panH-18);x.stroke();
  let by=PY+56;
  [starters[5],...bench].forEach((r,i)=>{
    const cx=pad+slotW*i+slotW/2;
    badge(x,cx,by,iconFor(r),lbl(roleOf(r.name),r.name),statOf(r),false,false);
  });
  by+=SMALL+24;
  if(coachRow)badge(x,pad+innerW/2,by,iconFor(coachRow),lbl('ALL',coachRow.name),statOf(coachRow),false,false);
  return cv;
}
let shot=null;
async function showImage(cv,name){
  const url=cv.toDataURL('image/png');shot={url,name,cv};
  const ov=document.createElement('div');ov.id='shot';ov.setAttribute('role','dialog');ov.setAttribute('aria-label','Immagine pronta');
  ov.innerHTML=`<div class="shotbox"><img src="${url}" alt="Anteprima immagine"><p class="sub" style="margin:10px 0">Tieni premuta l'immagine per salvarla o condividerla.</p><div class="row"><button class="primary grow" id="shotSave">Salva immagine</button><button id="shotClose">Chiudi</button></div></div>`;
  document.body.appendChild(ov);
}
async function exportImg(kind,arg){
  try{
    const cv=kind==='voti'?await imgVoti(arg):kind==='rose'?await imgRose(arg):kind==='formazione'?await imgFormazione(arg):await imgClassifica(arg);
    const nm=kind==='voti'?(arg!=null?'voti-'+S.teams[arg].name.toLowerCase()+'-g'+S.giornata:'voti-giornata-'+S.giornata):
      kind==='rose'?(arg!=null?'rosa-'+S.teams[arg].name.toLowerCase():'rose-tutte'):
      kind==='formazione'?'formazione-'+S.teams[arg].name.toLowerCase()+'-g'+S.giornata:
      (arg==='gen'?'classifica-generale-g':arg==='day'?'classifica-giornata-':'classifiche-g')+S.giornata;
    await showImage(cv,nm+'.png');
  }catch(e){toast('Impossibile creare l\'immagine')}
}

function inLineup(team,name){
  const k=norm(name);
  return [...team.starters,team.coach,...team.bench].some(n=>norm(n)===k);
}
/* ---------- proposte di scambio tra utenti ---------- */
// Si propone, si accetta e si rifiuta solo con le funzioni del database (sql/scambi.sql): è lui che
// sposta i giocatori e manda le notifiche. Qui si mostrano le proposte fatte e ricevute
const SCAMBI=window.FANTA&&window.FANTA.scambi;
function miaSquadra(){const i=window.FANTA&&window.FANTA.team!=null?window.FANTA.team:MY_TEAM;return i!=null&&S.teams[i]?i:null}
function inAttesaPerMe(){const i=miaSquadra();return i==null?[]:(PROP||[]).filter(x=>x.stato==='attesa'&&x.a===i)}
function risposteNuove(){const i=miaSquadra();return i==null?[]:(PROP||[]).filter(x=>x.da===i&&!x.visto&&(x.stato==='accettata'||x.stato==='rifiutata'))}
async function leggiScambi(){
  if(!SCAMBI)return;
  const giro=++propGiro;
  let righe;try{righe=await SCAMBI.elenco()}catch(e){return}
  if(giro!==propGiro)return; // ne è partita un'altra, più recente
  const js=JSON.stringify(righe);if(js===propLette)return;
  propLette=js;PROP=righe;render();
}
// in cima a ogni scheda: la proposta ricevuta resta finché non si risponde, la risposta finché non si tocca Ok
function avvisoScambi(){
  const gia=ui.tab==='scambi'&&!(AUTH.isOwner&&ui.scVista==='diretto'); // lì le proposte si vedono per intero
  return(gia?'':inAttesaPerMe().map(x=>`<div class="warnbox sc-avviso"><b>${esc(x.da_nome)} ti ha inviato una proposta di scambio</b><button class="primary" data-sc-apri="${x.id}">Apri</button></div>`).join(''))
    +risposteNuove().map(x=>`<div class="warnbox sc-avviso"><b>${esc(x.a_nome)} ha ${x.stato==='accettata'?'accettato':'rifiutato'} la tua proposta</b><button data-sc-visto="${x.id}">Ok</button></div>`).join('');
}
const SC_RUOLO={COACH:'Allenatore',CENTRI:'Centro',ALI:'Ala',GUARDIE:'Guardia'};
const SC_ESITO={accettata:'Accettata',rifiutata:'Rifiutata',ritirata:'Ritirata',annullata:'Annullata: rose o crediti sono cambiati'};
// uno scambio vale solo a parità di ruolo (la stessa regola del database, private.ruoli_pari)
const SC_PL={COACH:['allenatore','allenatori'],CENTRI:['centro','centri'],ALI:['ala','ali'],GUARDIE:['guardia','guardie']};
const scRuoli=l=>l.map(p=>p.s||'').sort().join();
const scConta=l=>l.reduce((c,p)=>(c[p.s]=(c[p.s]||0)+1,c),{});
const scParole=c=>Object.keys(SC_PL).filter(r=>c[r]>0).map(r=>c[r]+' '+SC_PL[r][c[r]>1?1:0]).join(', ');
function scScelti(lato){ // i giocatori segnati da una parte, presi dalla rosa di quella squadra
  const i=lato==='scOffre'?miaSquadra():ui.scA,rosa=i!=null&&S.teams[i]?S.rose[S.teams[i].name]||[]:[];
  return ui[lato].map(n=>rosa.find(p=>norm(p.n)===norm(n))).filter(Boolean);
}
const scSaldo=nome=>Number((S.credits||{})[nome])||0;
const scCr=n=>n+(n===1?' credito':' crediti');
const scQuota=()=>parseInt(ui.scCrediti,10)||0;
const scQuando=d=>d?new Date(d).toLocaleString('it-IT',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:'Europe/Rome'}):'';
function scGiocatore(p){
  return`<div class="sc-g">${p.s==='COACH'?coachIcon(p.t):jerseyIcon(p.t,p.num)}<span class="sc-n">${esc(p.n)}<small>${esc([(p.t||'').trim(),SC_RUOLO[p.s]].filter(Boolean).join(' · '))}</small></span></div>`;
}
const scPago=(x,mia)=>(x.crediti>0?x.da:x.a)===mia; // crediti>0: li dà chi ha proposto; <0: chi riceve
function scLati(x,mia){ // sempre dal punto di vista di chi guarda
  const ricevuta=x.a===mia,ricevo=ricevuta?x.offre:x.chiede,cedo=ricevuta?x.chiede:x.offre,cr=Math.abs(x.crediti||0),pago=scPago(x,mia);
  const soldi=si=>cr&&si?`<div class="sc-g"><span class="sc-cr" aria-hidden="true">cr</span><span class="sc-n">${scCr(cr)}<small>adeguamento</small></span></div>`:'';
  return`<div class="sc-lati"><div><div class="eyebrow">Cedi</div>${(cedo||[]).map(p=>scGiocatore(p)).join('')}${soldi(pago)}</div><div><div class="eyebrow">Ricevi</div>${(ricevo||[]).map(p=>scGiocatore(p)).join('')}${soldi(!pago)}</div></div>`;
}
function scRicevuta(x,mia){
  const fermo=propInCorso?'disabled':'';
  const devo=x.crediti<0?-x.crediti:0,corto=devo>scSaldo(x.a_nome),no=fermo||corto?'disabled':'';
  return`<section class="card sc-ricevuta"><h2>${esc(x.da_nome)} ti ha inviato una proposta di scambio</h2>
    <p class="sub">${scQuando(x.creata)}</p>${scLati(x,mia)}
    ${giornataAperta()?`<div class="warnbox">La giornata ${S.giornata} è in corso: se accetti, i giocatori scambiati si schierano dalla giornata ${S.giornata+1}. Per la ${S.giornata} restano dov'erano.</div>`:''}
    ${corto?`<div class="warnbox">Per accettare servono ${scCr(devo)} e ne hai ${scSaldo(x.a_nome)}: per ora puoi solo rifiutare.</div>`:''}
    ${ui.scConferma===x.id?`<p class="sc-chiedi">Confermi? Lo scambio è immediato.</p><div class="row"><button class="primary grow" data-sc-si="${x.id}" ${no}>Sì, accetta</button><button class="grow" data-sc-no="1" ${fermo}>Annulla</button></div>`
      :`<div class="row" style="margin-top:12px"><button class="primary grow" data-sc-accetta="${x.id}" ${no}>Accetta</button><button class="danger grow" data-sc-rifiuta="${x.id}" ${fermo}>Rifiuta</button></div>`}
  </section>`;
}
function scNuova(mia){
  const chi=ui.scA!==mia&&S.teams[ui.scA]?ui.scA:null;
  return`<section class="card"><h2>Nuova proposta</h2>
    <div class="chips sc-squadre" role="group" aria-label="Squadra a cui proporre lo scambio">${S.teams.map((t,i)=>i===mia?'':`<button class="chip" data-sc-a="${i}" aria-pressed="${i===chi}">${esc(t.name)}</button>`).join('')}</div></section>`;
}
// la schermata a tutto schermo: la mia rosa a sinistra, quella dell'altra squadra a destra; si toccano i giocatori,
// poi «Procedi» porta al riepilogo con i crediti e «Invia proposta»
const SC_SIGLA={COACH:'AL',CENTRI:'C',ALI:'A',GUARDIE:'G'};
function scCarta(p,lato,scelti){
  const nome=String(p.n).trim(),primo=nome.split(/\s+/)[0],cogn=cognome(nome),sigla=SC_SIGLA[p.s]||'';
  return`<button class="sc-carta${lato==='scChiede'?' dx':''}" data-sc-gioc="${esc(p.n)}" data-lato="${lato}" aria-pressed="${scelti.has(norm(p.n))}" aria-label="${esc([p.n,SC_RUOLO[p.s],(p.t||'').trim()].filter(Boolean).join(', '))}"><span class="sc-viso">${p.s==='COACH'?coachIcon(p.t):jerseyIcon(p.t,p.num)}<span class="sc-r ${sigla}" aria-hidden="true">${sigla}</span></span><span class="sc-testo"><span class="sc-cogn">${esc(cogn)}</span><span class="sc-det">${esc([primo!==cogn?primo:'',(p.t||'').trim()].filter(Boolean).join(' · '))}</span></span></button>`;
}
function scColonne(mia,chi){ // riga per riga lo stesso ruolo, in ordine di cognome
  const mio=S.rose[S.teams[mia].name]||[],suo=S.rose[S.teams[chi].name]||[],miei=new Set(ui.scOffre.map(norm)),suoi=new Set(ui.scChiede.map(norm));
  let celle='';
  [...SG_RUOLI,['']].forEach(([ruolo])=>{
    const di=l=>l.filter(p=>ruolo?p.s===ruolo:!SG_RUOLI.some(([r])=>r===p.s)).sort((a,b)=>byName(a.n,b.n)),L=di(mio),R=di(suo);
    for(let i=0;i<Math.max(L.length,R.length);i++)celle+=(L[i]?scCarta(L[i],'scOffre',miei):'<span></span>')+(R[i]?scCarta(R[i],'scChiede',suoi):'<span></span>');
  });
  return`<div class="sc-colonne">${celle}</div>`;
}
function scStato(offro,chiedo,suo){ // cosa manca perché i ruoli tornino
  if(!offro.length&&!chiedo.length)return'Tocca chi cedi e chi vuoi da '+suo+'.';
  const a=scConta(offro),b=scConta(chiedo),daSuoi={},daMiei={};
  Object.keys(SC_PL).forEach(r=>{const d=(a[r]||0)-(b[r]||0);if(d>0)daSuoi[r]=d;if(d<0)daMiei[r]=-d});
  const manca=[scParole(daSuoi)&&scParole(daSuoi)+' di '+suo,scParole(daMiei)&&scParole(daMiei)+' tra i tuoi'].filter(Boolean).join(' e ');
  return manca?'Da scegliere: '+manca:`Ruoli pari ✓ (${scParole(a)})`;
}
function scSchermata(){
  const mia=miaSquadra(),chi=ui.scA,mio=S.teams[mia].name,suo=S.teams[chi].name;
  const offro=scScelti('scOffre'),chiedo=scScelti('scChiede'),pari=offro.length>0&&scRuoli(offro)===scRuoli(chiedo);
  if(SG.scambio===1)return{titolo:'Proposta di scambio',sotto:'',
    corpo:`<div class="sc-sfida"><div><b>La tua squadra</b><small>${esc(mio)} · ${scCr(scSaldo(mio))}</small></div><span class="sc-frecce" aria-hidden="true">⇄</span><div class="dx"><b>${esc(suo)}</b><small>${scCr(scSaldo(suo))}</small></div></div>`+scColonne(mia,chi),
    piede:`<p class="sc-stato" role="status">${esc(scStato(offro,chiedo,suo))}</p><button class="primary" id="scProcedi" ${pari?'':'disabled'}>Procedi</button>`};
  const quota=scQuota(),chiedoCr=ui.scVerso==='chiedo',corto=quota>scSaldo(chiedoCr?suo:mio);
  const problema=!pari?`Gli scambi sono solo a parità di ruolo: torna indietro e completa la scelta.`
    :corto?`${chiedoCr?esc(suo)+(scSaldo(suo)?' ha solo '+scCr(scSaldo(suo)):' non ha crediti residui'):(scSaldo(mio)?'Hai solo '+scCr(scSaldo(mio)):'Non hai crediti residui')}.`:'';
  return{titolo:'Conferma proposta',sotto:'A '+suo,
    corpo:`<div class="sc-conferma">${scLati({da:mia,a:chi,offre:offro,chiede:chiedo,crediti:chiedoCr?-quota:quota},mia)}
      <div class="sc-crediti"><div class="eyebrow">Adeguamento in crediti (facoltativo)</div>
        <div class="row"><div class="chips" role="group" aria-label="Chi dà i crediti">${[['do','Li do io'],['chiedo','Li chiedo']].map(([v,l])=>`<button class="chip" data-sc-verso="${v}" aria-pressed="${ui.scVerso===v}">${l}</button>`).join('')}</div>
          <input id="scCrediti" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="3" placeholder="0" value="${esc(ui.scCrediti)}" aria-label="Crediti di adeguamento"></div>
        <p class="sub">Crediti residui: tu ${scSaldo(mio)}, ${esc(suo)} ${scSaldo(suo)}.</p></div>
      ${problema?`<div class="warnbox">${problema}</div>`:''}
      ${giornataAperta()?`<div class="warnbox">La giornata ${S.giornata} è in corso: se ${esc(suo)} accetta, i giocatori scambiati si schierano dalla giornata ${S.giornata+1}. Per la ${S.giornata} restano dov'erano.</div>`:''}</div>`,
    piede:`<button class="primary" id="scInvia" ${pari&&!corto&&!propInCorso?'':'disabled'}>Invia proposta</button>`};
}
function scStoria(x,mia){
  const ricevuta=x.a===mia,altra=ricevuta?x.da_nome:x.a_nome,cr=Math.abs(x.crediti||0),pago=scPago(x,mia);
  const nomi=(l,soldi)=>[...(l||[]).map(p=>p.n),...(cr&&soldi?[scCr(cr)]:[])].join(', ');
  return`<div class="hist"><b>${ricevuta?'Da':'A'} ${esc(altra)}</b> · ${SC_ESITO[x.stato]||esc(x.stato)}<div class="det">Per te: ${esc(nomi(ricevuta?x.offre:x.chiede,!pago))} · Per ${esc(altra)}: ${esc(nomi(ricevuta?x.chiede:x.offre,pago))} · ${scQuando(x.risposta||x.creata)}</div></div>`;
}
function viewProposte(){
  const mia=miaSquadra(),solo=t=>`<section class="card"><h2>Scambi</h2><p class="sub">${t}</p></section>`;
  if(!SCAMBI)return solo('Le proposte di scambio funzionano sul sito della lega.');
  if(mia==null)return solo('Il tuo accesso non è collegato a una squadra.');
  if(PROP==null)return solo('Carico le proposte…');
  const inviate=PROP.filter(x=>x.stato==='attesa'&&x.da===mia),chiuse=PROP.filter(x=>x.stato!=='attesa').slice(0,20);
  return inAttesaPerMe().map(x=>scRicevuta(x,mia)).join('')+scNuova(mia)
    +inviate.map(x=>`<section class="card"><h2>In attesa di ${esc(x.a_nome)}</h2><p class="sub">Inviata il ${scQuando(x.creata)}</p>${scLati(x,mia)}<div class="row" style="margin-top:10px"><button class="ghost" data-sc-ritira="${x.id}" ${propInCorso?'disabled':''}>Ritira proposta</button></div></section>`).join('')
    +(chiuse.length?`<section class="card"><h2>Storico</h2>${chiuse.map(x=>scStoria(x,mia)).join('')}</section>`:'');
}
const scErrore=e=>e&&e.code==='P0001'?e.message.charAt(0).toUpperCase()+e.message.slice(1):'Non riesco a collegarmi, riprova';
async function scFai(azione,fatto){ // una alla volta: due tocchi non fanno due proposte
  if(propInCorso)return;
  propInCorso=true;render();
  try{fatto(await azione())}catch(e){toast(scErrore(e))}
  propInCorso=false;propLette='';render();
  await leggiScambi();
}
function scInvia(){
  const mia=miaSquadra(),a=ui.scA;if(mia==null||!S.teams[a])return;
  const offre=scScelti('scOffre'),chiede=scScelti('scChiede');
  if(!offre.length||!chiede.length)return toast('Scegli almeno un giocatore da dare e uno da ricevere');
  if(scRuoli(offre)!==scRuoli(chiede))return toast('Gli scambi sono solo a parità di ruolo');
  const crediti=ui.scVerso==='chiedo'?-scQuota():scQuota();
  return scFai(()=>SCAMBI.proponi(a,offre.map(p=>p.n),chiede.map(p=>p.n),crediti),()=>{chiudiScelta();ui.scOffre=[];ui.scChiede=[];ui.scCrediti='';ui.scVerso='do';ui.scA=null;toast('Proposta inviata a '+S.teams[a].name)});
}
function scRispondi(id,si){
  const x=(PROP||[]).find(y=>y.id===id); // insieme alla risposta vanno i crediti che si sono visti sullo schermo
  return scFai(()=>SCAMBI.rispondi(id,si,x?x.crediti||0:0),esito=>{ui.scConferma=null;toast({accettata:'Scambio eseguito',rifiutata:'Proposta rifiutata',ritirata:'La proposta era stata ritirata',annullata:'Proposta non più valida: rose o crediti sono cambiati'}[esito]||'Fatto')});
}
function scRitira(id){return scFai(()=>SCAMBI.ritira(id),esito=>toast(esito==='ritirata'?'Proposta ritirata':'Ormai non si può ritirare: '+String(SC_ESITO[esito]||esito).toLowerCase()))}
async function scVisto(id){
  const x=(PROP||[]).find(y=>y.id===id);if(x){x.visto=true;render()}
  try{await SCAMBI.visto(id)}catch(e){}
}
function scScegli(lato,nome){
  if(!SG.scambio||(lato!=='scOffre'&&lato!=='scChiede'))return;
  const l=ui[lato],i=l.findIndex(n=>norm(n)===norm(nome));
  if(i>=0)l.splice(i,1);else l.push(nome);
  render(); // ridisegna la pagina e, con lei, la schermata aperta
}
function viewScambi(){
  if(!AUTH.isOwner)return viewProposte();
  const n=inAttesaPerMe().length;
  return`<div class="chips" role="group" aria-label="Tipo di scambio">${[['proposte','Proponi scambio'+(n?' ('+n+')':'')],['diretto','Scambio diretto']].map(([v,l])=>`<button class="chip" data-scvista="${v}" aria-pressed="${ui.scVista===v}">${l}</button>`).join('')}</div>`
    +(ui.scVista==='diretto'?viewScambioDiretto():viewProposte());
}
function viewScambioDiretto(){
  const names=S.teams.map(x=>x.name);
  let{teamA:ta,teamB:tb}=ui.trade;
  // stessa impostazione della scheda Rose: per ruolo e cognome, con maglia, squadra NBA e prezzo.
  // data-tsel porta la posizione del giocatore nella rosa salvata, non quella nell'elenco a video
  const rosaDi=(ti,side)=>{
    const nome=names[ti],list=S.rose[nome]||[],cred=S.credits[nome];
    const sel=side==='A'?ui.trade.selA:ui.trade.selB;
    const spent=list.reduce((a,x)=>a+(Number(x.p)||0),0);
    const body=SECS.concat([['','Altri']]).map(([k,l])=>{
      const rows=list.map((x,ix)=>[x,ix]).filter(([x])=>k?x.s===k:!SECS.some(([s])=>s===x.s)).sort((a,b)=>byName(a[0],b[0]));
      return rows.length?`<div class="grp eyebrow">${l}</div>`+rows.map(([x,ix])=>`<label class="slot tradeRow"><input type="checkbox" data-tsel="${side}:${ix}" ${sel.has(ix)?'checked':''}>
        <div style="min-width:0"><div class="nm">${x.s==='COACH'?coachIcon(x.t):jerseyIcon(x.t,x.num)}${esc(x.n)}</div><div class="det">${esc((x.t||'').trim())||'—'}</div></div>
        <div class="pts num" style="font-size:16px">${x.p??''}</div></label>`).join(''):'';
    }).join('');
    return `<section class="card"><h2>${esc(nome)} cede</h2>
      <p class="sub" style="margin-top:6px">${list.length} in rosa · ${spent} crediti spesi${cred!=null?` · ${cred} residui`:''}</p>
      ${body||'<p class="sub">Rosa vuota.</p>'}</section>`;
  };
  const warn=ui.trade.warn||[];
  return `<section class="card">
    <h2>Scambio tra squadre</h2>
    <p class="sub">Seleziona chi cede ciascuna squadra. I giocatori passano nell'altra rosa con il loro prezzo. I crediti residui non cambiano: aggiornali a mano nella scheda Rose se serve.</p>
    ${giornataAperta()?`<div class="warnbox">La giornata ${S.giornata} è in corso: chi scambi resta per questa giornata alla squadra che lo cede, nella nuova si schiera dalla ${S.giornata+1}.</div>`:''}
    <div class="row">
      <select id="teamA" aria-label="Prima squadra" class="grow">${names.map((n,i)=>`<option value="${i}" ${i===ta?'selected':''} ${i===tb?'disabled':''}>${esc(n)}</option>`).join('')}</select>
      <select id="teamB" aria-label="Seconda squadra" class="grow">${names.map((n,i)=>`<option value="${i}" ${i===tb?'selected':''} ${i===ta?'disabled':''}>${esc(n)}</option>`).join('')}</select>
    </div>
  </section>
  ${rosaDi(ta,'A')}
  ${rosaDi(tb,'B')}
  <section class="card">
    <div class="row"><button class="primary grow" id="doTrade" ${(ui.trade.selA.size||ui.trade.selB.size)?'':'disabled'}>Esegui scambio</button></div>
    ${warn.length?`<div class="warnbox">Attenzione, erano in formazione e vanno sostituiti nella scheda Formazioni: ${esc(warn.join(', '))}.</div>`:''}
    ${S.lastTrade?`<div style="margin-top:10px"><button id="undoTrade" class="ghost">Annulla ultimo scambio</button></div>`:''}
  </section>`;
}

function viewInfortuni(){
  const q=norm(ui.injuryFilter||'');
  const filtered=S.injuries.filter(x=>!q||norm(x.player).includes(q)||norm(x.team).includes(q));
  const tier=s=>{s=(s||'').trim();
    if(/\bout\b|\bir\b|suspended|not\s*with\s*team/i.test(s))return'bad';
    if(/doubtful|questionable|day.?to.?day|game.?time/i.test(s))return'warn';
    if(/probable|available|cleared|expected\s*to\s*play/i.test(s))return'good';
    return'';
  };
  const groups={};
  filtered.forEach(x=>{(groups[x.team]=groups[x.team]||[]).push(x)});
  const teamNames=Object.keys(groups).sort((a,b)=>norm(a).localeCompare(norm(b)));
  const groupsHtml=teamNames.map(tn=>{
    const arr=groups[tn].slice().sort((a,b)=>surnameKey(a.player).localeCompare(surnameKey(b.player)));
    const code=teamAbbrFromName(tn);
    const rows=arr.map(x=>`<tr><td class="nm">${esc(x.player)}</td><td>${esc(x.pos||'')}</td><td>${esc(x.injury||'')}</td><td class="tag-${tier(x.status)}">${esc(x.status||'')}</td><td>${esc(x.updated||'')}</td></tr>`).join('');
    return `<div class="tgroup">
      <div class="tghead">${teamBadge(code)}<span class="tgname">${esc(tn)}</span><span class="tgcount">${arr.length}</span></div>
      <div class="tblwrap"><table class="itbl"><thead><tr><th>Giocatore</th><th>Pos</th><th>Infortunio</th><th>Stato</th><th>Agg.</th></tr></thead><tbody>${rows}</tbody></table></div>
    </div>`;
  }).join('');
  return `${AUTH.isOwner?`<section class="card"><h2>Injury report</h2>
    <textarea id="injuryPaste" placeholder="Incolla qui l'elenco infortuni…" aria-label="Injury report da incollare">${esc(ui.injuryPaste||'')}</textarea>
    <div class="row" style="margin-top:8px"><button class="primary grow" id="applyInjuries">Importa</button><button id="clearInjuries" class="danger">Svuota</button></div>
    ${ui.injuryMsg?`<div class="status" style="white-space:pre-line">${esc(ui.injuryMsg)}</div>`:''}
  </section>`:''}
  <section class="card"><h2>${AUTH.isOwner?'Elenco':'Injury report'} (${filtered.length}${q&&filtered.length!==S.injuries.length?' di '+S.injuries.length:''})</h2>
    <input id="injuryFilter" placeholder="Cerca giocatore o squadra…" aria-label="Cerca negli infortuni" value="${esc(ui.injuryFilter||'')}" style="margin-bottom:8px">
    ${S.injuries.length?(filtered.length?groupsHtml:'<p class="sub">Nessun risultato per questa ricerca.</p>'):'<p class="sub">Nessun dato caricato.</p>'}
  </section>`;
}
/* ---------- news NBA: il server legge NBC Sports e RotoWire ogni minuto e scrive league/news ---------- */
let NEWS=null,newsAltro='';
const NEWS_TIPI={Injury:'Infortunio',Transaction:'Mercato'};
function quandoNews(iso){
  const d=new Date(iso);if(isNaN(d))return'';
  const giorno=x=>x.toLocaleDateString('it-IT',{timeZone:'Europe/Rome',day:'2-digit',month:'2-digit'});
  const ora=d.toLocaleTimeString('it-IT',{timeZone:'Europe/Rome',hour:'2-digit',minute:'2-digit'});
  if(giorno(d)===giorno(new Date()))return'oggi '+ora;
  if(giorno(d)===giorno(new Date(Date.now()-864e5)))return'ieri '+ora;
  return giorno(d)+' '+ora;
}
/* giocatori preferiti: ognuno ha i suoi e riceve una notifica per ogni loro nuova notizia */
const PREFERITI=window.FANTA&&window.FANTA.preferiti;
let PREF=null; // chiave -> nome dei miei preferiti (null: non ancora letti)
async function leggiPreferiti(){
  if(!PREFERITI)return;
  let righe;try{righe=await PREFERITI.elenco()}catch(e){return}
  const nuovi=new Map(righe.map(r=>[r.chiave,r.nome]));
  const uguali=PREF&&PREF.size===nuovi.size&&[...nuovi.keys()].every(k=>PREF.has(k));
  PREF=nuovi;
  if(!uguali&&ui.tab==='news')render();
}
// il nome com'è più le altre grafie note, per riconoscere il giocatore nelle notizie
function chiaviDi(nome){
  const k=faKey(nome),piana=norm(String(nome).trim().replace(/\s+(jr|sr|ii|iii|iv|v)\.?$/i,''));
  return[...new Set([k,piana,...Object.keys(FA_ALIAS).filter(a=>FA_ALIAS[a]===k)])];
}
function stella(nome){
  if(!PREFERITI||!PREF||!nome||faKey(nome).length<2)return'';
  const si=PREF.has(faKey(nome));
  return`<button class="stella" data-stella="${esc(nome)}" aria-pressed="${si}" aria-label="${si?'Togli dai preferiti':'Aggiungi ai preferiti'}: ${esc(nome)}">${si?'★':'☆'}</button>`;
}
async function cambiaPreferito(nome){
  const k=faKey(nome);if(!PREFERITI||!PREF||k.length<2)return;
  const era=PREF.has(k),prima=PREF.get(k);
  era?PREF.delete(k):PREF.set(k,nome);render();
  try{
    if(era)await PREFERITI.togli(k);
    else{await PREFERITI.aggiungi(k,nome,chiaviDi(nome));toast(NOTIF==='attive'?'Avvisi attivi per '+nome:nome+' è tra i preferiti: attiva le notifiche per ricevere gli avvisi')}
  }catch(e){era?PREF.set(k,prima):PREF.delete(k);render();toast('Non riesco a salvare il preferito, riprova')}
}
// tutti i giocatori NBA: rose delle squadre, svincolati e chi compare nelle notizie
function tuttiIGiocatori(){
  const m=new Map();
  const metti=(n,t)=>{if(!n)return;const k=faKey(n);if(k.length>1&&!m.has(k))m.set(k,{n,t})};
  S.teams.forEach(x=>(S.rose[x.name]||[]).forEach(p=>{if(p.s!=='COACH')metti(p.n,p.t)}));
  faList().forEach(e=>metti(e.n,e.t));
  ((NEWS&&NEWS.items)||[]).forEach(x=>metti(x.p,teamAliasNorm(x.sq)));
  return[...m.values()];
}
function prefSuggeriti(){
  const q=norm(ui.prefFilter||'');
  if(q.length<2)return'';
  const trovati=tuttiIGiocatori().filter(g=>norm(g.n).includes(q)).sort((a,b)=>a.n.localeCompare(b.n));
  if(!trovati.length)return'<p class="sub">Nessun giocatore trovato.</p>';
  return trovati.slice(0,8).map(g=>`<div class="pref-riga">${teamBadge(g.t)}<div class="nm">${esc(g.n)}</div>${stella(g.n)}</div>`).join('')
    +(trovati.length>8?`<p class="sub">Altri ${trovati.length-8}: scrivi qualche lettera in più.</p>`:'');
}
function prefAvviso(){
  if(notifMostra)return''; // l'invito in alto c'è già
  const testo={
    spente:'Per ricevere gli avvisi attiva le notifiche su questo telefono.<div class="row" style="margin-top:8px"><button class="primary" id="notifSi">Attiva notifiche</button></div>',
    iphone:'Su iPhone gli avvisi arrivano se apri il sito in Safari, tocchi Condividi, «Aggiungi alla schermata Home» e attivi le notifiche dalla nuova icona.',
    bloccate:'Le notifiche di FantaNBA sono bloccate: per ricevere gli avvisi riattivale nelle impostazioni del telefono.',
    assenti:'Questo browser non riceve notifiche: per gli avvisi apri FantaNBA dal telefono e attivale.'
  }[NOTIF];
  return testo?`<div class="warnbox" style="margin:0 0 10px">${testo}</div>`:'';
}
// f dice la fonte: 'ts' theScore, 'rw' RotoWire, niente per NBC. NBC ha un giocatore per notizia;
// un titolo delle altre può citarne più d'uno, o nessuno
const giocatoriDi=x=>x.f?(x.pp||[]):(x.p?[x.p]:[]);
const fonteNews=x=>x.f==='ts'?'theScore':x.f==='rw'?'RotoWire':'NBC';
function newsTable(){
  const tutte=(NEWS&&NEWS.items)||[];
  if(!tutte.length)return'<p class="sub">Le notizie non sono ancora arrivate.</p>';
  // quale squadra del fanta ha il giocatore in rosa
  const di=new Map();
  S.teams.forEach((t,i)=>(S.rose[t.name]||[]).forEach(p=>di.set(faKey(p.n),i)));
  const fanta=n=>{const i=di.get(faKey(n));return i!=null?S.teams[i].name:''};
  const q=norm(ui.newsFilter||'');
  const rows=tutte
    .filter(x=>!q||[x.sq,x.h,...giocatoriDi(x).flatMap(n=>[n,fanta(n)])].some(v=>norm(v||'').includes(q)))
    .map(x=>{
      const sotto=`<span class="det">${esc([quandoNews(x.t),NEWS_TIPI[x.tipo]||x.tipo,fonteNews(x)].filter(Boolean).join(' · '))}</span>`;
      const testo=sitoNews(x.u)?`<button class="nlink" data-news="${esc(x.u)}" data-chi="${esc(x.p||'News NBA')}"><span class="ntit">${esc(x.h)}</span>${sotto}</button>`
        :linkFuori(x.u)?`<a class="nlink" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer"><span class="ntit">${esc(x.h)}</span>${sotto}</a>`:esc(x.h)+sotto;
      // la sigla della squadra NBA sta col primo giocatore, ogni giocatore ha la sua squadra del fanta
      const nomi=giocatoriDi(x);
      const chi=(nomi.length?nomi:['']).map((n,j)=>{
        const f=fanta(n),mio=f&&di.get(faKey(n))===MY_TEAM;
        return`<div class="nnome constella"><span>${esc(n||(x.f?'NBA':'—'))}</span>${stella(n)}</div><div class="nsq">${!j&&x.sq?teamBadge(teamAliasNorm(x.sq)):''}${f?`<span class="fchip${mio?' mio':''}">${esc(f)}</span>`:''}</div>`;
      }).join('');
      return `<tr><td>${chi}</td><td>${testo}</td></tr>`;
    });
  if(!rows.length)return'<p class="sub">Nessun risultato per questa ricerca.</p>';
  return `<div class="tblwrap ntwrap"><table class="itbl ntbl"><thead><tr><th>Giocatore</th><th>Notizia</th></tr></thead><tbody>${rows.join('')}</tbody></table></div>`;
}
/* preferiti: i giocatori in fila da scorrere di lato e, sotto, tutte le loro notizie. Il server le
   conserva tutte: se ne leggono trenta alla volta, le più vecchie man mano che si scende */
const ARCH={chiave:null,righe:[],cursore:null,fine:false,carico:false,errore:false,giro:0,quando:0};
const idNotizia=x=>x.f==='ts'?'ts:'+((/\/news\/(\d+)/.exec(x.u)||[])[1]||x.u):x.u;
const senzaSuffisso=n=>String(n).trim().replace(/\s+(jr|sr|ii|iii|iv|v)\.?$/i,'').split(/\s+/);
const nomeBreve=n=>{const p=senzaSuffisso(n);return p.length<2?p[0]:p[0][0]+'. '+p.slice(1).join(' ')};
const cognome=n=>{const p=senzaSuffisso(n);return p.slice(1).join(' ')||p[0]};
const iniziali=n=>{const p=senzaSuffisso(n);return(p[0][0]+(p.length>1?p[p.length-1][0]:'')).toUpperCase()};
function quandoFa(iso){
  const min=Math.floor((Date.now()-new Date(iso))/6e4);
  if(isNaN(min))return'';
  return min<1?'adesso':min<60?min+' min fa':min<1440?Math.floor(min/60)+' h fa':quandoNews(iso);
}
function filaPreferiti(){
  // squadra NBA e numero di maglia di ciascuno: dalle rose, altrimenti dalla lista giocatori o dalle notizie
  const scheda=new Map();
  S.teams.forEach(x=>(S.rose[x.name]||[]).forEach(p=>{if(p.s!=='COACH')scheda.set(faKey(p.n),{t:p.t,num:p.num})}));
  faList().forEach(e=>{if(!scheda.has(e.k))scheda.set(e.k,{t:e.t})});
  ((NEWS&&NEWS.items)||[]).forEach(x=>{if(x.p&&!scheda.has(faKey(x.p)))scheda.set(faKey(x.p),{t:x.sq})});
  const miei=[...PREF].sort((a,b)=>cognome(a[1]).localeCompare(cognome(b[1])));
  return`<div class="pfila" id="pfila"><button class="pcirc piu" data-prefpiu aria-expanded="${ui.prefPiu}" aria-label="${ui.prefPiu?'Chiudi la ricerca':'Aggiungi un giocatore'}"><span class="pimg">${ui.prefPiu?'×':'+'}</span><span class="pnome">${ui.prefPiu?'Chiudi':'Aggiungi'}</span></button>${miei.length?'<span class="psep"></span>':''}${miei.map(([k,n])=>{
    const g=scheda.get(k)||{};
    return`<button class="pcirc" data-pchi="${esc(k)}" aria-pressed="${ui.prefChi===k}" aria-label="Notizie di ${esc(n)}"><span class="pimg">${jerseyIcon(teamAliasNorm(g.t||''),g.num||iniziali(n))}</span><span class="pnome">${esc(nomeBreve(n))}</span></button>`;
  }).join('')}</div>`;
}
// nomi scelti: il giocatore toccato nella fila, altrimenti tutti i preferiti
const scelti=()=>ui.prefChi&&PREF.has(ui.prefChi)?new Map([[ui.prefChi,PREF.get(ui.prefChi)]]):PREF;
function notiziePreferite(){
  const chi=scelti(),tutte=new Map();
  if(ARCH.chiave===chiaveArchivio())ARCH.righe.filter(daMostrare).forEach(x=>tutte.set(idNotizia(x),x));
  // le ultime arrivate (league/news) vincono su quelle dell'archivio; quelle più vecchie del punto
  // in cui è arrivato l'archivio aspettano il loro turno, così non restano buchi
  const limite=ARCH.chiave===chiaveArchivio()&&!ARCH.fine&&ARCH.cursore?new Date(ARCH.cursore.t):null;
  ((NEWS&&NEWS.items)||[]).forEach(x=>{
    if(!giocatoriDi(x).some(n=>chi.has(faKey(n))))return;
    const id=idNotizia(x);
    if(tutte.has(id)||!limite||new Date(x.t)>=limite)tutte.set(id,x);
  });
  return[...tutte.values()].sort((a,b)=>new Date(b.t)-new Date(a.t));
}
const chiaviArchivio=()=>[...new Set([...scelti().values()].flatMap(chiaviDi))].sort();
const chiaveArchivio=()=>chiaviArchivio().join(',');
function listaNotizie(){
  const righe=notiziePreferite();
  const di=new Map();
  S.teams.forEach((t,i)=>(S.rose[t.name]||[]).forEach(p=>di.set(faKey(p.n),i)));
  const carte=righe.map(x=>{
    const chi=giocatoriDi(x).map(n=>{
      const i=di.get(faKey(n));
      return`<span class="ncchi">${esc(n)}${i!=null?` <span class="fchip${i===MY_TEAM?' mio':''}">${esc(S.teams[i].name)}</span>`:''}</span>`;
    }).join('');
    const quando=[quandoFa(x.t),x.f?fonteNews(x):'NBC Sports',NEWS_TIPI[x.tipo]||x.tipo].filter(Boolean).join(' · ');
    const dentro=`<span class="nctit">${esc(x.h)}</span><span class="ncsotto">${x.sq?teamBadge(teamAliasNorm(x.sq)):''}${chi}</span><span class="ncquando">${esc(quando)}</span>`;
    const id=esc(idNotizia(x));
    return sitoNews(x.u)?`<button class="ncarta" data-nid="${id}" data-news="${esc(x.u)}" data-chi="${esc(x.p||'News NBA')}">${dentro}</button>`
      :linkFuori(x.u)?`<a class="ncarta" data-nid="${id}" href="${esc(x.u)}" target="_blank" rel="noopener noreferrer">${dentro}</a>`:`<div class="ncarta" data-nid="${id}">${dentro}</div>`;
  }).join('');
  const chiSolo=ui.prefChi&&PREF.get(ui.prefChi);
  const letto=ARCH.chiave===chiaveArchivio(); // lo stato dell'archivio vale solo per la scelta attuale
  let fondo='';
  if(letto&&ARCH.carico)fondo=righe.length?'Carico le notizie più vecchie…':'Carico le notizie…';
  else if(letto&&ARCH.errore)fondo='Non riesco a caricare le notizie più vecchie. <button data-riprovanews>Riprova</button>';
  else if(!righe.length)fondo=chiSolo?`Nessuna notizia su ${esc(chiSolo)}.`:'Nessuna notizia sui tuoi preferiti.';
  else if(letto&&ARCH.fine)fondo='Non ci sono notizie più vecchie.';
  return carte+`<p class="nfondo">${fondo}</p>`;
}
async function caricaArchivio(){
  if(!PREFERITI||!PREFERITI.archivio||!PREF||!PREF.size)return;
  const chiavi=chiaviArchivio(),chiave=chiavi.join(',');
  if(ARCH.chiave!==chiave)Object.assign(ARCH,{chiave,righe:[],cursore:null,fine:false,carico:false,errore:false,quando:Date.now()});
  if(ARCH.carico||ARCH.fine)return;
  const giro=++ARCH.giro;
  ARCH.carico=true;ARCH.errore=false;disegnaNotizie();
  let righe=null;
  try{righe=await PREFERITI.archivio(chiavi,ARCH.cursore)}catch(e){console.warn('archivio news',e)}
  if(giro!==ARCH.giro||ARCH.chiave!==chiave)return; // nel frattempo è cambiata la scelta
  ARCH.carico=false;
  if(righe){
    ARCH.righe.push(...righe);
    const u=righe[righe.length-1];
    if(u)ARCH.cursore={t:u.t,id:u.id};
    ARCH.fine=righe.length<30;
  }else ARCH.errore=true;
  disegnaNotizie();
}
// dove si è arrivati a leggere: la scheda in cima alla lista resta dov'è anche se ne arrivano di nuove
function puntoLista(){
  const box=document.getElementById('nscroll');if(!box)return null;
  const fila=document.getElementById('pfila'),p={lato:fila?fila.scrollLeft:0,giu:box.scrollTop};
  if(box.scrollTop>8){
    const alto=box.getBoundingClientRect().top;
    const c=[...box.querySelectorAll('[data-nid]')].find(x=>x.getBoundingClientRect().bottom>alto+1);
    if(c){p.id=c.dataset.nid;p.scarto=c.getBoundingClientRect().top-alto}
  }
  return p;
}
function tornaPunto(p){
  const box=document.getElementById('nscroll');if(!box||!p)return;
  const fila=document.getElementById('pfila');if(fila)fila.scrollLeft=p.lato;
  box.scrollTop=p.giu;
  const c=p.id&&[...box.querySelectorAll('[data-nid]')].find(x=>x.dataset.nid===p.id);
  if(c)box.scrollTop+=c.getBoundingClientRect().top-box.getBoundingClientRect().top-p.scarto;
}
// la lista arriva fino in fondo allo schermo, sopra la barra delle sezioni
function misuraNotizie(){
  const box=document.getElementById('nscroll');if(!box)return;
  const barra=document.querySelector('nav.bar'),sopra=box.getBoundingClientRect().top+window.scrollY;
  box.style.height=Math.max(280,window.innerHeight-sopra-(barra?barra.offsetHeight:0)-6)+'px';
}
function controllaFondo(){
  const box=document.getElementById('nscroll');
  if(!box||ARCH.carico||ARCH.errore||ARCH.fine)return;
  if(box.scrollHeight-box.scrollTop-box.clientHeight<300)caricaArchivio();
}
function disegnaNotizie(){
  const el=document.getElementById('nlista');if(!el||!PREF)return;
  const p=puntoLista();
  el.innerHTML=listaNotizie();
  tornaPunto(p);
  controllaFondo();
}
window.addEventListener('resize',misuraNotizie);
document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='nscroll')controllaFondo()},{capture:true,passive:true});
/* lettore: la pagina di NBC o di theScore dentro l'app, con i suoi script spenti: niente banner dei
   cookie, tracciamento o pubblicità. La cornice non può aprire finestre né portare via l'app */
const NBC_URL=/^https:\/\/www\.nbcsports\.com\//,SCORE_URL=/^https:\/\/www\.thescore\.com\//;
const sitoNews=u=>NBC_URL.test(u)?'NBC':SCORE_URL.test(u)?'theScore':'';
// RotoWire non si apre nel lettore: le sue notizie sono un titolo con il collegamento al loro sito
const linkFuori=u=>/^https:\/\/www\.rotowire\.com\//.test(u);
function apriNotizia(u,chi){
  const sito=sitoNews(u);if(!sito)return;
  const attesa=document.createElement('p');attesa.textContent='Carico la notizia…';
  const f=document.createElement('iframe');
  f.title='Notizia di '+sito;
  f.setAttribute('sandbox','allow-same-origin'); // senza allow-scripts né allow-popups
  f.src=u;
  $('#lettoreCorpo').replaceChildren(attesa,f);
  $('#lettoreTitolo').textContent=chi;
  $('#lettoreFonte').textContent=sito;
  const chiuso=$('#lettore').hidden;
  $('#lettore').hidden=false;
  document.body.style.overflow='hidden';
  if(chiuso)history.pushState({fantaNews:1},''); // così il tasto indietro del telefono chiude il lettore
}
function chiudiNotizia(daIndietro){
  if($('#lettore').hidden)return;
  $('#lettore').hidden=true;
  $('#lettoreCorpo').replaceChildren();
  document.body.style.overflow='';
  if(!daIndietro&&history.state&&history.state.fantaNews)history.back();
}
window.addEventListener('popstate',e=>{if(!(e.state&&e.state.fantaNews))chiudiNotizia(true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){chiudiNotizia();chiudiScheda();chiudiScelta()}});
/* ---------- Partite: le partite NBA di ogni notte, lette da ESPN attraverso il server ---------- */
const PG_DA='20261001',PG_A='20270630';
const PG={giorno:'',base:'',dati:new Map(),box:new Map(),aperta:'',timer:null,seq:0,errore:false,centra:true,scroll:0,scorri:{}};
const pgFmt=o=>new Intl.DateTimeFormat('it-IT',o);
const PG_ORA=pgFmt({hour:'2-digit',minute:'2-digit',timeZone:'Europe/Rome'});
const PG_SETT=pgFmt({weekday:'short',timeZone:'UTC'}),PG_MESE=pgFmt({month:'short',timeZone:'UTC'});
const PG_LUNGA=pgFmt({weekday:'long',day:'numeric',month:'long',timeZone:'UTC'}),PG_CORTA=pgFmt({weekday:'long',day:'numeric',timeZone:'UTC'});
const pgData=g=>new Date(Date.UTC(+g.slice(0,4),+g.slice(4,6)-1,+g.slice(6)));
const pgIso=g=>g.slice(0,4)+'-'+g.slice(4,6)+'-'+g.slice(6);
const pgPiu=(g,n)=>{const d=pgData(g);d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10).replace(/-/g,'')};
// le partite hanno la data americana: in Italia sono la notte tra quel giorno e il successivo.
// Fino alle 15 italiane resta in primo piano la notte appena giocata, poi si passa a quella che viene.
function pgStanotte(){
  const p=new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()-9*36e5));
  return p.replace(/-/g,'');
}
function pgTitolo(g){
  const d=pgPiu(g,1);
  return 'Notte tra '+(g.slice(0,6)===d.slice(0,6)?PG_CORTA:PG_LUNGA).format(pgData(g))+' e '+PG_LUNGA.format(pgData(d));
}
function pgPrepara(){
  const oggi=pgStanotte();
  if(!PG.giorno||PG.base!==oggi){PG.giorno=oggi;PG.base=oggi;PG.aperta='';PG.centra=true}
}
let pgStriscia={oggi:'',html:''};
function pgGiorni(){
  const oggi=pgStanotte();
  if(pgStriscia.oggi!==oggi){
    let h='';
    for(let g=PG_DA;g<=PG_A;g=pgPiu(g,1)){
      const d=pgData(g);
      h+=`<button class="pg-g${g===oggi?' oggi':''}" data-giorno="${g}" aria-pressed="false"><span>${g===oggi?'Stanotte':PG_SETT.format(d)}</span><b>${d.getUTCDate()}</b><span>${PG_MESE.format(d)}</span></button>`;
    }
    pgStriscia={oggi,html:h};
  }
  return pgStriscia.html;
}
function pgStato(p){
  const t=p.tipo||'';
  if(/POSTPONED/.test(t))return 'Rinviata';
  if(/CANCEL|FORFEIT/.test(t))return 'Annullata';
  if(p.stato==='pre')return /DELAY/.test(t)?'In ritardo':p.orario===false?'Da definire':PG_ORA.format(new Date(p.t));
  const ot=p.periodo>5?(p.periodo-4)+'OT':'OT';
  if(p.stato==='post')return p.periodo>4?'Finale '+ot:'Finale';
  if(/HALFTIME/.test(t))return 'Intervallo';
  const q=p.periodo>4?ot:'Q'+p.periodo;
  return /END_PERIOD/.test(t)?'Fine '+q:q+' · '+p.orologio;
}
function pgSquadraRiga(s,p,casa){
  return `<span class="pg-sq${p.stato==='post'&&!s.v?' persa':''}">${teamBadge(s.s)}<span class="pg-nome">${esc(s.n||s.s)}${casa?' <span aria-label="in casa">🏠</span>':''}</span><b class="num">${p.stato==='pre'?'':esc(s.p??'')}</b></span>`;
}
const PG_COL=['MIN','PT','RIM','AST','REC','STO','PP','FAL','TIRI','3PT','TL','+/-'];
// la rosa di chi sta usando l'app (senza gli allenatori), per colorarne i giocatori
function pgMiei(){
  const i=window.FANTA&&window.FANTA.team!=null?window.FANTA.team:MY_TEAM,t=i!=null&&S.teams[i];
  // quelli in rosa adesso e, se c'è stato uno scambio a giornata in corso, anche chi si schiera fino a fine giornata
  return new Set((t&&S.rose?[...(S.rose[t.name]||[]),...rosaGiornata(t.name)]:[]).filter(p=>p.s!=='COACH').map(p=>faKey(p.n)));
}
function pgTabella(id,s,i,stato,miei){
  // il nome apre la scheda del giocatore (medie e game log)
  const link=x=>x.id?`<button class="pg-nome" data-atleta="${esc(x.id)}" data-chi="${esc(x.f||x.n)}">${esc(x.n)}</button>`:`<span class="pg-nome">${esc(x.n)}</span>`;
  const mio=x=>!!x.f&&miei.has(faKey(x.f)),nome=x=>mio(x)?`<span class="pg-mio">${link(x)}</span>`:link(x);
  const riga=x=>`<tr><th scope="row"${mio(x)?' class="pg-mio"':''}><span class="pg-chi">${link(x)}${x.r?`<small class="pg-ruolo">${esc(x.r)}</small>`:''}</span></th>${x.v.map(v=>`<td>${esc(v)}</td>`).join('')}</tr>`;
  const giocato=s.giocatori.filter(x=>x.v),tit=giocato.filter(x=>x.tit),panca=giocato.filter(x=>!x.tit);
  const sep=panca.length&&tit.length?`<tr class="pg-sep"><th>Panchina</th><td colspan="${PG_COL.length}"></td></tr>`:'';
  // chi non ha giocato: per scelta dell'allenatore, oppure per un altro motivo (infortunio…)
  const fermi=s.giocatori.filter(x=>!x.v),scelta=x=>!x.no||/COACH/i.test(x.no);
  const panchinari=fermi.filter(scelta).map(nome),altri=fermi.filter(x=>!scelta(x)).map(x=>nome(x)+' ('+esc(String(x.no).toLowerCase())+')');
  return `<div class="pg-sqt">${teamBadge(s.s)}<strong>${esc(s.n||s.s)}</strong></div>
    <div class="pg-tab" data-scorri="${esc(id)}-${i}"><table><thead><tr><th scope="col">Giocatore</th>${PG_COL.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead>
    <tbody>${tit.map(riga).join('')}${sep}${panca.map(riga).join('')}</tbody>
    ${s.totali?`<tfoot><tr><th scope="row">Totale</th>${s.totali.map(v=>`<td>${esc(v)}</td>`).join('')}</tr></tfoot>`:''}</table></div>
    ${panchinari.length?`<p class="pg-fuori">${stato==='in'?'Non ancora entrati':'Non entrati'}: ${panchinari.join(', ')}</p>`:''}
    ${altri.length?`<p class="pg-fuori">Fuori: ${altri.join(', ')}</p>`:''}`;
}
function pgBox(p){
  const b=PG.box.get(p.id);
  if(!b)return `<p class="sub">${PG.errore?'Non riesco a caricare il boxscore, riprovo tra poco.':'Carico il boxscore…'}</p>`;
  if(!b.squadre.some(s=>s.giocatori.some(x=>x.v)))return '<p class="sub">Il boxscore non è ancora disponibile.</p>';
  const n=Math.max(4,...b.squadre.map(s=>s.q.length)),miei=pgMiei();
  const teste=Array.from({length:n},(_,i)=>i<4?i+1:i===4?'OT':(i-3)+'OT');
  return `<table class="pg-q"><thead><tr><th></th>${teste.map(x=>`<th scope="col">${x}</th>`).join('')}<th scope="col">T</th></tr></thead>
    <tbody>${b.squadre.map(s=>`<tr><th scope="row">${esc(s.s)}</th>${teste.map((x,i)=>`<td>${esc(s.q[i]??'')}</td>`).join('')}<td><b>${esc(s.p??'')}</b></td></tr>`).join('')}</tbody></table>
    ${b.squadre.map((s,i)=>pgTabella(p.id,s,i,b.stato,miei)).join('')}`;
}
function pgGara(p){
  const vivo=p.stato==='in',giocata=p.stato!=='pre'&&!/POSTPONED|CANCEL|FORFEIT/.test(p.tipo||''),aperta=giocata&&PG.aperta===p.id;
  const dentro=`<span class="pg-squadre">${pgSquadraRiga(p.ospite,p,false)}${pgSquadraRiga(p.casa,p,true)}</span>
    <span class="pg-stato">${vivo?'<i class="pg-live" aria-hidden="true"></i>':''}${esc(pgStato(p))}${giocata?`<span class="pg-apri">${aperta?'Chiudi ▴':'Boxscore ▾'}</span>`:''}</span>`;
  return `<section class="card pg-gara${vivo?' viva':''}">${giocata?`<button class="pg-testata" data-gara="${esc(p.id)}" aria-expanded="${aperta}">${dentro}</button>`:`<div class="pg-testata">${dentro}</div>`}${aperta?`<div class="pg-box">${pgBox(p)}</div>`:''}</section>`;
}
function pgCorpo(){
  if(!window.FANTA||!window.FANTA.partite)return '<p class="sub">Le partite si vedono dal sito della lega.</p>';
  const d=PG.dati.get(PG.giorno),testa=`<h3 class="pg-notte">${pgTitolo(PG.giorno)}</h3>`;
  if(!d)return testa+`<p class="sub">${PG.errore?'Non riesco a caricare le partite, riprovo tra poco.':'Carico le partite…'}</p>`;
  const avviso=PG.errore?'<p class="sub">Connessione assente: i dati potrebbero non essere aggiornati.</p>':'';
  return testa+avviso+(d.length?d.map(pgGara).join(''):'<p class="sub">Nessuna partita in questa notte.</p>');
}
function viewPartite(){
  pgPrepara();
  return `<section class="card">
    <div class="pg-top"><h2>Partite NBA</h2><input type="date" id="pgCalendario" aria-label="Scegli una data" min="${pgIso(PG_DA)}" max="${pgIso(PG_A)}" value="${pgIso(PG.giorno)}"></div>
    <div class="pg-giorni" id="pgGiorni">${pgGiorni()}</div>
    <button id="pgOggi" class="ghost" hidden>Torna a stanotte</button>
  </section>
  <div id="pgCorpo">${pgCorpo()}</div>`;
}
// giorno scelto in evidenza (e portato al centro quando serve)
function pgSegna(){
  const s=$('#pgGiorni');if(!s)return;
  s.querySelectorAll('[aria-pressed=true]').forEach(x=>x.setAttribute('aria-pressed','false'));
  const scelto=s.querySelector(`[data-giorno="${PG.giorno}"]`);
  if(scelto)scelto.setAttribute('aria-pressed','true');
  const c=$('#pgCalendario');if(c&&document.activeElement!==c)c.value=pgIso(PG.giorno);
  $('#pgOggi').hidden=PG.giorno===pgStanotte();
  if(PG.centra&&scelto&&s.clientWidth){s.scrollLeft=scelto.offsetLeft-(s.clientWidth-scelto.offsetWidth)/2;PG.scroll=s.scrollLeft;PG.centra=false}
  else s.scrollLeft=PG.scroll;
}
function pgRiposiziona(){document.querySelectorAll('#pgCorpo [data-scorri]').forEach(e=>{e.scrollLeft=PG.scorri[e.dataset.scorri]||0})}
function pgDopoDisegno(){pgSegna();pgRiposiziona()}
// aggiorna solo l'elenco, senza rifare la pagina: il calendario e le tabelle restano dove sono
function pgRidisegna(){
  const c=$('#pgCorpo');if(!c)return;
  const h=pgCorpo();if(c.dataset.h===h)return;
  const y=window.scrollY;
  c.innerHTML=h;c.dataset.h=h;pgRiposiziona();window.scrollTo(0,y);
}
function pgFerma(){clearTimeout(PG.timer);PG.timer=null}
async function pgCarica(){
  pgFerma();
  if(ui.tab!=='partite'||!window.FANTA||!window.FANTA.partite)return;
  const seq=++PG.seq,giorno=PG.giorno,box=PG.aperta?[PG.aperta]:[];
  let r=null,limite;
  try{
    r=await Promise.race([window.FANTA.partite({giorno,box}),new Promise((_,ko)=>{limite=setTimeout(()=>ko(new Error('tempo scaduto')),20000)})]);
    if(!r||!Array.isArray(r.partite))throw new Error('risposta non valida');
    PG.dati.set(giorno,r.partite);
    Object.entries(r.box||{}).forEach(([id,v])=>PG.box.set(id,v));
  }catch(e){r=null}
  clearTimeout(limite);
  if(seq!==PG.seq||ui.tab!=='partite')return; // nel frattempo è partita una richiesta più nuova, o si è cambiata scheda
  PG.errore=!r;
  pgRidisegna();pgProgramma();
}
// quando richiedere di nuovo: ogni 10 secondi se si gioca, all'ora d'inizio se si deve ancora giocare, mai se è tutto finito
function pgProgramma(){
  pgFerma();
  if(ui.tab!=='partite'||document.visibilityState!=='visible')return;
  const d=PG.dati.get(PG.giorno)||[],box=PG.aperta&&PG.box.get(PG.aperta);
  const inCorso=d.some(p=>p.stato==='in')||!!(box&&box.stato==='in');
  const attese=d.filter(p=>p.stato==='pre'&&!/POSTPONED|CANCEL|FORFEIT/.test(p.tipo||''));
  let fra=0;
  if(PG.errore||inCorso)fra=10000;
  else if(attese.length){const manca=Math.min(...attese.map(p=>Date.parse(p.t)||0))-Date.now();fra=manca<60000?(manca>-36e5*6?10000:300000):Math.min(manca-30000,300000)}
  if(fra)PG.timer=setTimeout(pgCarica,fra);
}
function pgScegli(g,centra){
  if(!/^\d{8}$/.test(g)||g<PG_DA||g>PG_A)return;
  PG.giorno=g;PG.base=pgStanotte();PG.aperta='';PG.errore=false;PG.centra=!!centra;
  pgSegna();pgRidisegna();pgCarica();
}
function pgApri(id){
  PG.aperta=PG.aperta===id?'':id;
  pgRidisegna();
  // se si è chiuso un boxscore più in alto, la partita toccata resta in vista
  const el=document.querySelector(`#pgCorpo [data-gara="${CSS.escape(id)}"]`),alto=el?el.getBoundingClientRect().top:99;
  if(alto<70)window.scrollBy(0,alto-70);
  if(PG.aperta)pgCarica();else pgProgramma();
}
document.addEventListener('change',e=>{if(e.target.id==='pgCalendario'&&e.target.value)pgScegli(e.target.value.replace(/-/g,''),true)});
/* ---------- scheda giocatore: medie stagionali e game log, da ESPN attraverso il server ---------- */
const SC={dati:new Map(),aperto:'',seq:0};
const SC_MEDIE=['PG','MIN','PT','RIM','AST','REC','STO','PP','FAL','TIRI','T%','3PT','3P%','TL','TL%'];
const SC_GARA=['MIN','PT','RIM','AST','REC','STO','PP','FAL','TIRI','3PT','TL'];
const SC_MESI={january:'Gennaio',february:'Febbraio',march:'Marzo',april:'Aprile',may:'Maggio',june:'Giugno',october:'Ottobre',november:'Novembre',december:'Dicembre'};
const scNum=v=>esc(String(v).replace(/\./g,','));
const scCelle=v=>v.map(x=>`<td>${scNum(x)}</td>`).join('');
const scTabella=(teste,corpo,piede)=>`<div class="pg-tab sc-tab"><table><thead><tr>${teste.map(t=>`<th scope="col">${t}</th>`).join('')}</tr></thead><tbody>${corpo}</tbody>${piede?`<tfoot>${piede}</tfoot>`:''}</table></div>`;
function schedaHtml(g){
  const dati=[g.ruolo,g.numero?'#'+g.numero:'',g.eta?g.eta+' anni':''].filter(Boolean).join(' · ');
  const i=g.infortunio,giorno=iso=>/^\d{4}-\d\d-\d\d/.test(iso)?iso.slice(8,10)+'/'+iso.slice(5,7):'';
  const testa=`<div class="sc-testa">${g.squadra?teamBadge(g.squadra):''}<div><h2>${esc(g.nome)}</h2><div class="det">${esc(dati)}</div></div></div>`
    +(i&&i.stato?`<p class="sc-inf">Infortunio: ${esc([i.stato,i.tipo].filter(Boolean).join(' – '))}${giorno(i.rientro)?' · rientro previsto '+giorno(i.rientro):''}</p>`:'');
  let medie;
  if(!g.stagioni)medie='<p class="sub">Medie non disponibili in questo momento.</p>';
  else if(!g.stagioni.length)medie='<p class="sub">Ancora nessuna partita in NBA.</p>';
  else medie=scTabella(['Stagione',...SC_MEDIE],
    g.stagioni.map(x=>`<tr><th scope="row">${esc(x.s)}<small>${esc(x.sq)}</small></th>${scCelle(x.v)}</tr>`).join(''),
    g.carriera?`<tr><th scope="row">Carriera</th>${scCelle(g.carriera)}</tr>`:'');
  const colonne=['Partita','Ris.',...SC_GARA];
  const gara=x=>{const d=x.d?lvGiorno(x.d):'';return `<tr><th scope="row">${d?d.slice(6)+'/'+d.slice(4,6):''} ${x.casa?'vs':'@'} ${esc(x.avv)}</th><td class="${x.esito==='W'?'sc-v':'sc-s'}">${x.esito==='W'?'V':'S'} ${esc(x.p)}</td>${scCelle(x.v)}</tr>`};
  const mese=m=>`<tr class="pg-sep"><th>${esc(SC_MESI[m.mese.toLowerCase()]||m.mese)}</th><td colspan="${colonne.length-1}"></td></tr>`
    +m.gare.map(gara).join('')+(m.media?`<tr class="sc-media"><th scope="row">Media</th><td></td>${scCelle(m.media)}</tr>`:'');
  const titolo=t=>t.replace('Regular Season','· stagione regolare').replace(/Postseason|Playoffs/,'· playoff');
  let log;
  if(!g.partite)log='<section class="card"><h3>Game log</h3><p class="sub">Partite non disponibili in questo momento.</p></section>';
  else if(!g.partite.length)log='<section class="card"><h3>Game log</h3><p class="sub">Nessuna partita giocata in questa stagione.</p></section>';
  else log=g.partite.map(t=>`<section class="card"><h3>Game log ${esc(titolo(t.titolo))}</h3>${scTabella(colonne,t.mesi.map(mese).join(''))}</section>`).join('');
  return testa+`<section class="card"><h3>Medie stagionali</h3>${medie}</section>`+log;
}
function apriScheda(id,nome){
  SC.aperto=id;
  $('#schedaTitolo').textContent=nome;
  const chiuso=$('#scheda').hidden;
  $('#scheda').hidden=false;document.body.style.overflow='hidden';
  if(chiuso)history.pushState({fantaScheda:1},''); // così il tasto indietro del telefono chiude la scheda
  $('#schedaCorpo').scrollTop=0;
  const c=SC.dati.get(id);
  if(c&&Date.now()-c.alle<120000){$('#schedaCorpo').innerHTML=schedaHtml(c.g);return}
  caricaScheda(id);
}
async function caricaScheda(id){
  const seq=++SC.seq;let g=null,limite;
  $('#schedaCorpo').innerHTML='<p>Carico la scheda…</p>';
  try{
    const r=await Promise.race([window.FANTA.partite({giocatore:id}),new Promise((_,ko)=>{limite=setTimeout(()=>ko(new Error('tempo scaduto')),20000)})]);
    g=r&&r.giocatore;if(!g||!g.nome)throw new Error('risposta non valida');
    if(g.stagioni&&g.partite)SC.dati.set(id,{alle:Date.now(),g}); // se manca un pezzo, la prossima volta si richiede
  }catch(e){g=null}
  clearTimeout(limite);
  if(seq!==SC.seq||SC.aperto!==id||$('#scheda').hidden)return; // chiusa o passata a un altro nel frattempo
  $('#schedaCorpo').innerHTML=g?schedaHtml(g):`<p>Non riesco a caricare la scheda.</p><p><button data-riprova="${esc(id)}">Riprova</button></p>`;
}
function chiudiScheda(daIndietro){
  if($('#scheda').hidden)return;
  $('#scheda').hidden=true;SC.aperto='';$('#schedaCorpo').replaceChildren();document.body.style.overflow='';
  if(!daIndietro&&history.state&&history.state.fantaScheda)history.back();
}
window.addEventListener('popstate',e=>{if(!(e.state&&e.state.fantaScheda))chiudiScheda(true)});
document.addEventListener('scroll',e=>{
  const x=e.target;if(!x||x===document||!x.dataset)return;
  if(x.id==='pgGiorni')PG.scroll=x.scrollLeft;else if(x.dataset.scorri)PG.scorri[x.dataset.scorri]=x.scrollLeft;
},true);
document.addEventListener('visibilitychange',()=>{
  if(ui.tab!=='partite')return;
  if(document.visibilityState!=='visible')return pgFerma();
  if(PG.base!==pgStanotte())render(); // è passato un giorno con l'app aperta
  pgCarica();
});
window.addEventListener('online',()=>{if(ui.tab==='partite')pgCarica()});

/* ---------- voti in diretta: cosa chiedere e quando ---------- */
// stato di un insieme di voti: 'live' se si sta giocando, 'provvisori' se le partite sono finite ma i voti non ancora caricati
function lvStato(ct){return ct.rows.some(r=>r.c.inCorso)?'live':ct.rows.some(r=>r.c.live)?'provvisori':''}
function lvEtichetta(ct){const s=lvStato(ct);return s?`<span class="lv-tag${s==='live'?' viva':''}">${s}</span>`:''}
function lvClasse(c){return c.live&&c.status!=='missing'?(c.inCorso?' lv viva':' lv'):''}
// giorno americano (AAAAMMGG) di un orario: è quello con cui ESPN elenca le partite
function lvGiorno(iso){return new Intl.DateTimeFormat('en-CA',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(iso)).replace(/-/g,'')}
function lvIniziati(){const now=Date.now();return turniOf(S.giornata).filter(t=>now>=new Date(t.lockAt).getTime())}
const lvPuo=()=>!!(window.FANTA&&window.FANTA.partite);
// il turno ha ancora squadre senza risultato salvato? (se il calendario non è stato letto non si sa: sì)
function lvMancanti(t){
  const m=matchupsOf(S.giornata),r=S.gameResults||{};
  return !m||Object.keys(m).some(s=>m[s].turno===t.n&&!r[s]);
}
function lvServe(){
  return (ui.tab==='voti'||ui.tab==='squadre')&&document.visibilityState==='visible'
    &&lvPuo()&&!attesaCalendario()&&lvIniziati().some(lvMancanti);
}
const lvSaltata=p=>/POSTPONED|CANCEL|FORFEIT/.test(p.tipo||'');
function lvChiedi(corpo){
  return Promise.race([window.FANTA.partite(corpo),new Promise((_,ko)=>setTimeout(()=>ko(new Error('tempo scaduto')),20000))]);
}
// partite di un giorno: quando sono tutte finite non si richiedono più
async function lvElenco(d){
  const l=LV.giorni.get(d);
  if(l&&l.every(p=>p.stato==='post'||lvSaltata(p)))return l;
  const r=await lvChiedi({giorno:d,box:[]});
  if(!r||!Array.isArray(r.partite))throw new Error('risposta non valida');
  LV.giorni.set(d,r.partite);return r.partite;
}
// per ogni squadra NBA la sola partita che conta: quella del calendario; se il calendario di questa
// giornata non è stato letto nell'app, la prima che gioca dall'inizio della giornata
async function lvContano(){
  const g=S.giornata,turni=turniOf(g),m=matchupsOf(g),conta=new Map();
  for(const t of lvIniziati()){
    if(!lvMancanti(t))continue;
    const da=lvGiorno(t.lockAt),dopo=turni.find(x=>x.n===t.n+1);
    const fine=dopo?lvGiorno(dopo.lockAt):pgPiu(da,m?3:1);
    const attese=m?Object.keys(m).filter(s=>m[s].turno===t.n):null;
    for(let d=da,i=0;i<3&&(d===da||d<fine);d=pgPiu(d,1),i++){
      for(const p of await lvElenco(d)){
        if(lvSaltata(p))continue;
        for(const [s,avv] of [[p.casa.s,p.ospite.s],[p.ospite.s,p.casa.s]]){
          if(conta.has(s)||(m&&m[s]&&(m[s].turno!==t.n||m[s].opp!==avv)))continue;
          conta.set(s,{p,turno:t});
        }
      }
      if(attese&&attese.every(s=>conta.has(s)))break;
    }
  }
  return conta;
}
// una riga del boxscore di ESPN nel formato dei boxscore dell'app
function lvNumeri(x){const n=i=>Number(x.v[i])||0;return{n:x.f,mp:x.v[0],pts:n(1),reb:n(2),ast:n(3),stl:n(4),blk:n(5),tov:n(6),pf:n(7)}}
async function lvCarica(){
  clearTimeout(LV.timer);LV.timer=null;
  if(LV.busy||!lvServe())return;
  LV.busy=true;
  const g=S.giornata;let fra=30000;
  try{
    const conta=await lvContano(),vive=new Map(); // partita -> squadre per cui conta
    conta.forEach((x,s)=>{
      if((S.gameResults||{})[s]||x.p.stato==='pre')return;
      if(!vive.has(x.p.id))vive.set(x.p.id,{p:x.p,turno:x.turno.n,squadre:new Set()});
      vive.get(x.p.id).squadre.add(s);
    });
    const da=[...vive.keys()].filter(id=>{const b=LV.box.get(id);return!b||b.stato!=='post'});
    for(let i=0;i<da.length;i+=3){
      const r=await lvChiedi({box:da.slice(i,i+3)});
      Object.entries((r&&r.box)||{}).forEach(([id,v])=>LV.box.set(id,v));
    }
    const stat=new Map(),coach={};
    vive.forEach(({p,turno,squadre},id)=>{
      const b=LV.box.get(id);
      ((b&&b.squadre)||[]).forEach(q=>{
        if(!squadre.has(q.s))return;
        q.giocatori.forEach(x=>{
          if(!x.f)return;
          const base={sq:q.s,turno};
          if(x.v)stat.set(faKey(x.f),{...base,p:lvNumeri(x),inCorso:b.stato==='in'});
          else stat.set(faKey(x.f),{...base,...(b.stato==='post'?{dnp:true}:{attesa:true})});
        });
      });
      if(p.stato!=='post')return;
      [[p.casa,p.ospite],[p.ospite,p.casa]].forEach(([a,o])=>{if(squadre.has(a.s)&&a.p!=null&&o.p!=null)coach[a.s]={sq:a.s,turno,pts:a.p,opp:o.p}});
      // chi è in una rosa ma a partita finita non compare nel boxscore (inattivo) non è sceso in campo
      if(b&&b.stato==='post')Object.values(S.rose||{}).forEach(l=>(l||[]).forEach(x=>{
        const sq=String(x.t||'').trim().toUpperCase(),k=faKey(x.n);
        if(x.s!=='COACH'&&squadre.has(sq)&&!stat.has(k))stat.set(k,{sq,turno,dnp:true});
      }));
    });
    LV.giornata=g;LV.stat=stat;LV.coach=coach;
    // ogni 20 secondi se si gioca, altrimenti alla prossima palla a due o al prossimo turno
    const aperte=[...conta].filter(([s])=>!(S.gameResults||{})[s]).map(([,x])=>x.p);
    const prossime=[...aperte.filter(p=>p.stato==='pre').map(p=>Date.parse(p.t)),...turniOf(g).map(t=>Date.parse(t.lockAt)).filter(x=>x>Date.now())].filter(Boolean);
    fra=aperte.some(p=>p.stato==='in')?20000:prossime.length?Math.min(Math.max(Math.min(...prossime)-Date.now(),20000),600000):600000;
  }catch(e){fra=30000} // senza rete restano i voti di prima
  LV.busy=false;
  if(!lvServe())return;
  LV.timer=setTimeout(lvCarica,fra);
  lvDisegna();
}
// si ridisegna solo se è cambiato qualcosa, e non mentre si sta scegliendo o scrivendo
function lvDisegna(){
  const firma=JSON.stringify([LV.giornata,[...LV.stat],LV.coach]);
  if(firma===LV.firma)return;
  const a=document.activeElement;
  if(a&&(a.tagName==='SELECT'||a.tagName==='TEXTAREA')){clearTimeout(LV.timer);LV.timer=setTimeout(lvCarica,8000);return}
  LV.firma=firma;
  const aperti=[...document.querySelectorAll('#view details')].map(d=>d.open);
  render();
  document.querySelectorAll('#view details').forEach((d,i)=>{if(aperti[i])d.open=true});
}
function lvFerma(){clearTimeout(LV.timer);LV.timer=null}
function lvAvvia(){
  if(!lvServe())return lvFerma();
  if(!LV.busy&&!LV.timer)lvCarica();
}
document.addEventListener('visibilitychange',()=>{lvFerma();lvAvvia()});
window.addEventListener('online',()=>{lvFerma();lvAvvia()});

/* ---------- voti che restano: alla chiusura finiscono nel boxscore salvato ---------- */
// Lo fa solo l'amministratore, quando pubblica un turno o chiude la giornata: i voti presi dalle partite
// finite entrano nel boxscore come se li avesse caricati lui. Un boxscore caricato a mano li sostituisce.
const lvData=iso=>lvGiorno(iso).replace(/(\d{4})(\d\d)(\d\d)/,'$1-$2-$3');
// salva le partite dei turni indicati; lancia un errore, senza cambiare nulla, se non riesce a leggerle tutte
async function votiSalva(turni){
  const g=S.giornata,conta=await lvContano(),da=new Map(),aperte=new Set();
  conta.forEach((x,s)=>{
    if(!turni.includes(x.turno.n)||(S.gameResults||{})[s])return;
    if(x.p.stato!=='post'){aperte.add(x.p.id);return}
    if(!da.has(x.p.id))da.set(x.p.id,{p:x.p,squadre:[]});
    da.get(x.p.id).squadre.push(s);
  });
  const ids=[...da.keys()].filter(id=>{const b=LV.box.get(id);return!b||b.stato!=='post'});
  for(let i=0;i<ids.length;i+=3){
    const r=await lvChiedi({box:ids.slice(i,i+3)});
    Object.entries((r&&r.box)||{}).forEach(([id,v])=>LV.box.set(id,v));
  }
  if(S.giornata!==g)throw new Error('giornata cambiata');
  const rosa=faRosaPlayers(),visti=new Set(S.box.map(p=>faKey(p.n))),nuove=[],perData=new Map(),risultati={},dataDi={};
  const aggiungi=(data,r)=>{
    const k=faKey(r.n);if(!k||visti.has(k))return;
    visti.add(k);nuove.push(r);
    if(!perData.has(data))perData.set(data,[]);
    perData.get(data).push(r);
  };
  da.forEach(({p,squadre},id)=>{
    const b=LV.box.get(id),data=lvData(p.t);
    squadre.forEach(s=>{
      const q=b&&b.stato==='post'&&(b.squadre||[]).find(x=>x.s===s);
      const [sua,altra]=p.casa.s===s?[p.casa,p.ospite]:[p.ospite,p.casa];
      if(!q||q.giocatori.filter(x=>x.v).length<5||sua.p==null||altra.p==null)throw new Error('boxscore incompleto: '+s);
      q.giocatori.forEach(x=>{
        if(!x.f)return;
        const k=faKey(x.f),n=rosa.has(k)?rosa.get(k).n:x.f; // il nome scritto come in rosa
        aggiungi(data,x.v?{...lvNumeri(x),n,espn:1}:{n,dnp:1,espn:1});
      });
      risultati[s]={pts:sua.p,opp:altra.p,oppTeam:altra.s};dataDi[s]=data;
    });
  });
  // chi è in una rosa di queste squadre ma non compare nel boxscore non è sceso in campo
  rosa.forEach(p=>{const s=String(p.t||'').trim().toUpperCase();if(risultati[s])aggiungi(dataDi[s],{n:p.n,dnp:1,espn:1})});
  if(Object.keys(risultati).length){
    S.boxUndo=snapshotBox();faSnapshot();
    perData.forEach((l,data)=>faTrack(l,data));
    S.box=S.box.concat(nuove);indexBox();
    S.gameResults={...(S.gameResults||{}),...risultati};
    S.teams.forEach(t=>{
      const s=abbrOf(t.coach,t.name),r=s&&risultati[s];
      if(r&&(t.coachPts===''||t.coachPts==null)){const v=coachBonusFor(r.pts,r.opp);if(v!=null)t.coachPts=v}
    });
  }
  calEntry(g).turni.forEach(t=>{if(turni.includes(t.n)&&(matchupsOf(g)?!lvMancanti(t):conta.size&&!aperte.size))t.salvati=true});
  return{giocatori:nuove.filter(r=>!r.dnp).length,aperte:aperte.size};
}
async function pubblicaTurno(n){
  const g=S.giornata,t=turniOf(g).find(x=>x.n===n);
  let esito=null;ui.calMsg='';
  if(lvPuo()&&lvMancanti(t)){
    ui.salvoVoti=n;render();
    try{esito=await votiSalva([n])}catch(e){console.error(e)}
    ui.salvoVoti=0;
    if(!esito){
      ui.calMsg='Non riesco a leggere i boxscore delle partite: turno non pubblicato. Riprova tra poco, oppure carica i boxscore nella sezione Giornata.';
      render();toast('Turno non pubblicato: riprova');return;
    }
  }
  t.published=true;
  if(esito){
    const m=matchupsOf(g),senza=m?Object.keys(m).filter(s=>m[s].turno===n&&!(S.gameResults||{})[s]):[];
    if(esito.aperte)ui.calMsg=`Attenzione: ${esito.aperte} partite del turno ${n} non sono ancora finite. I loro voti restano in diretta e li salvo quando chiudi la giornata.`;
    else if(senza.length)ui.calMsg=`Attenzione: non ho i voti di ${senza.join(', ')} (partita rinviata o non trovata).`;
  }
  save();render();toast(`Voti del turno ${n} pubblicati: formazioni sbloccate`);
}
async function preparaChiusura(){
  const g=S.giornata,iniziati=lvIniziati();
  ui.avvisoChiusura='';
  if(lvPuo()&&iniziati.some(lvMancanti)){
    ui.salvoVoti=-1;render();
    let esito=null;
    try{esito=await votiSalva(iniziati.map(t=>t.n))}catch(e){console.error(e)}
    ui.salvoVoti=0;
    if(S.giornata!==g)return render();
    if(!esito)ui.avvisoChiusura='Non riesco a leggere i boxscore delle partite non caricate: chiudendo adesso quei voti non entrerebbero in classifica. Annulla e riprova tra poco.';
    else{
      if(esito.aperte)ui.avvisoChiusura=`${esito.aperte} partite non sono ancora finite: i loro voti non entrerebbero in classifica.`;
      save();
    }
  }
  ui.confirm=true;render();
}
// all'apertura dell'app: turni già pubblicati ma rimasti senza voti salvati
let votiRecuperati=false;
async function votiRecupera(){
  if(votiRecuperati||!REAL_IS_OWNER||!AUTH.isOwner||!lvPuo())return;
  votiRecuperati=true;
  const turni=turniOf(S.giornata).filter(t=>t.published&&!t.salvati&&lvMancanti(t)).map(t=>t.n);
  if(!turni.length)return;
  try{
    const r=await votiSalva(turni);
    save();render();
    if(r.giocatori)toast(`Voti salvati: ${r.giocatori} giocatori`);
  }catch(e){console.error(e)}
}

function viewNews(){
  const pronti=!!(PREFERITI&&PREF),mie=pronti&&ui.newsVista==='preferiti';
  const viste=pronti?`<div class="chips">${[['tutte','Tutte'],['preferiti','★ Preferiti ('+PREF.size+')']].map(([v,l])=>`<button class="chip" data-vista="${v}" aria-pressed="${(mie?'preferiti':'tutte')===v}">${l}</button>`).join('')}</div>`:'';
  const testa=`<h2 style="margin-bottom:10px">News NBA</h2>${viste}`;
  if(!mie)return `<section class="card">${testa}
    <input id="newsFilter" placeholder="Cerca giocatore o squadra…" aria-label="Cerca nelle news" value="${esc(ui.newsFilter||'')}" style="margin-bottom:8px">
    <div id="newsBody">${newsTable()}</div>
  </section>`;
  if(ui.prefChi&&!PREF.has(ui.prefChi))ui.prefChi='';
  const cerca=ui.prefPiu||!PREF.size;
  const solo=ui.prefChi?PREF.get(ui.prefChi):'';
  return `<section class="pref">${testa}
    ${prefAvviso()}
    ${filaPreferiti()}
    ${cerca?`<input id="prefFilter" placeholder="Cerca un giocatore da aggiungere…" aria-label="Cerca un giocatore da aggiungere ai preferiti" autocomplete="off" value="${esc(ui.prefFilter||'')}">
    <div id="prefCerca">${prefSuggeriti()}</div>`:''}
    ${solo?`<div class="psolo"><span>Solo <strong>${esc(solo)}</strong></span><button data-pchi="">Tutti</button><button data-stella="${esc(solo)}">★ Togli</button></div>`:''}
    ${PREF.size?`<div class="nscroll" id="nscroll"><div id="nlista">${listaNotizie()}</div></div>`
      :'<p class="sub">Non hai ancora preferiti: cerca un giocatore qui sopra, oppure tocca ☆ accanto al suo nome in «Tutte». Riceverai una notifica per ogni sua nuova notizia.</p>'}
  </section>`;
}
function viewAltro(){
  const previewCard=REAL_IS_OWNER?`<section class="card"><h2>Anteprima</h2>
    <p class="sub">Guarda l'app come la vede un utente normale: puoi cambiare solo la tua squadra, senza le schede Giornata, Scambi e Dati. Torni amministratore col pulsante che compare in alto.</p>
    <button id="previewGuestBtn">Prova come utente normale</button>
  </section>`:'';
  return `${cardUtenti()}${previewCard}<section class="card"><h2>Copia di sicurezza</h2>
    <p class="sub">I dati della lega sono salvati online. Da qui puoi farne una copia di sicurezza (genera il testo, copialo e conservalo) oppure reimportarla.</p>
    <div class="row"><button id="mkBackup" class="primary">Genera backup</button><button id="cpBackup">Copia</button></div>
    <textarea id="backup" style="margin-top:8px" aria-label="Backup">${esc(ui.backup)}</textarea>
    <div class="row" style="margin-top:8px"><button id="doImport">Importa dal testo sopra</button></div>
  </section>
  <section class="card"><h2>Regole di punteggio</h2>
    <p class="sub">Uguali al foglio Excel.</p>
    <div class="det" style="font-size:14px;color:var(--ink)">
    Rimbalzi ×1,2 · Assist ×1,5 · Palle rubate ×2 · Stoppate ×2 · Palle perse −1 · Falli −0,5 · Punti ×1.<br>
    6 falli: −5. Doppia doppia +5, tripla doppia +10, quadrupla o più +50 (categorie contate: 10 punti, 10 rimbalzi, 10 assist, 8 rubate, 8 stoppate).<br>
    Quintetto con ruoli fissi (centro, due ali, due guardie) più un sesto uomo libero. Capitano a scelta tra i sei ×2, panchina ×½, allenatore a mano. In panchina deve sempre restare almeno un centro, un'ala e una guardia.<br>
    Punti classifica di giornata: ${LP.join(', ')}. Parità: stessi punti.</div>
  </section>`;
}

function render(){
  if(!AUTH.isOwner&&SOLO_ADMIN.includes(ui.tab))ui.tab='voti';
  if(!Array.isArray(ui.scOffre))ui.scOffre=[];
  if(!Array.isArray(ui.scChiede))ui.scChiede=[];
  ricordaVista();
  fixTeamCodes();
  ensureRosterFreeze();
  renderNav();
  const v={giornata:viewGiornata,voti:viewVoti,calendario:viewCalendario,squadre:viewSquadre,classifica:viewClassifica,penalita:viewPenalita,rose:viewRose,svincolati:viewSvincolati,scambi:viewScambi,infortuni:viewInfortuni,news:viewNews,partite:viewPartite,altro:viewAltro}[ui.tab]();
  const y=window.scrollY;
  const fe=document.activeElement;
  const refocusId=fe&&(fe.id==='injuryFilter'||fe.id==='faFilter'||fe.id==='newsFilter'||fe.id==='prefFilter'||fe.id==='scCrediti')?fe.id:null;
  const caret=refocusId&&fe.selectionStart!=null?fe.selectionStart:null;
  const punto=puntoLista();
  $('#view').innerHTML=avvisoScambi()+avvisoNotifiche()+avvisoPenalita()+v;
  disegnaCampana();
  applyReadOnlyUI();
  preparaScelte();
  renderRole();
  if(ui.tab==='partite')pgDopoDisegno();
  window.scrollTo(0,y);
  if(document.getElementById('nscroll')){
    // dopo mezz'ora si rilegge l'archivio da capo, ma non sotto gli occhi di chi è sceso a leggere
    if(Date.now()-ARCH.quando>18e5&&!(punto&&punto.giu>8))ARCH.chiave=null;
    misuraNotizie();tornaPunto(punto);
    if(!punto){ // si torna sulla vista: il giocatore scelto deve vedersi nella fila
      const f=document.getElementById('pfila'),s=f&&f.querySelector('[aria-pressed=true]');
      if(s)f.scrollLeft+=s.getBoundingClientRect().left-f.getBoundingClientRect().left-(f.clientWidth-s.offsetWidth)/2;
    }
    if(ARCH.chiave!==chiaveArchivio())caricaArchivio();else controllaFondo();
  }
  lvAvvia();
  if(refocusId){
    const el=document.getElementById(refocusId);
    if(el){el.focus();if(caret!=null)try{el.setSelectionRange(caret,caret)}catch(e){}}
  }
}
function go(tab){if(tab==='news'){ARCH.chiave=null;const box=document.getElementById('nscroll');if(box)box.scrollTop=0}ui.tab=tab;ui.confirm=false;ui.confirmReset=false;ui.delFoto=null;ui.auto=null;if(tab==='scambi')ui.scVista='proposte';lvFerma();render();window.scrollTo(0,0);if(tab==='news')leggiPreferiti();if(tab==='scambi'){ui.scConferma=null;leggiScambi()}if(tab==='partite')pgCarica();else pgFerma()}

/* ---------- eventi ---------- */
document.addEventListener('click',async e=>{
  const b=e.target.closest('button,[data-open],[data-lightbox]');if(!b)return;
  if(b.dataset.lightbox!==undefined){
    $('#lightboxImg').src=b.dataset.lightbox;$('#lightbox').hidden=false;return;
  }
  if(b.dataset.apriScelta!==undefined)return apriScelta(b.dataset.apriScelta);
  if(b.dataset.scegli!==undefined)return scegliGiocatore(b.dataset.scegli);
  if(b.id==='sceltaChiudi'&&SG.scambio===2){SG.scambio=1;render();$('#sceltaCorpo').scrollTop=0;return}
  if(b.id==='sceltaChiudi'||b.id==='sceltaVelo')return chiudiScelta();
  if(b.dataset.scGioc!==undefined)return scScegli(b.dataset.lato,b.dataset.scGioc);
  if(b.dataset.scA!==undefined){const i=+b.dataset.scA;if(ui.scA!==i){ui.scA=i;ui.scChiede=[]}render();return apriScambio()}
  if(b.id==='scProcedi'){SG.scambio=2;render();$('#sceltaCorpo').scrollTop=0;return}
  if(b.dataset.scVerso!==undefined){ui.scVerso=b.dataset.scVerso;return render()}
  if(b.dataset.scvista!==undefined){ui.scVista=b.dataset.scvista;ui.scConferma=null;return render()}
  if(b.dataset.scApri!==undefined){ui.scVista='proposte';return go('scambi')}
  if(b.dataset.scVisto!==undefined)return scVisto(+b.dataset.scVisto);
  if(b.dataset.scAccetta!==undefined){ui.scConferma=+b.dataset.scAccetta;return render()}
  if(b.dataset.scNo!==undefined){ui.scConferma=null;return render()}
  if(b.dataset.scSi!==undefined)return scRispondi(+b.dataset.scSi,true);
  if(b.dataset.scRifiuta!==undefined)return scRispondi(+b.dataset.scRifiuta,false);
  if(b.dataset.scRitira!==undefined)return scRitira(+b.dataset.scRitira);
  if(b.id==='scInvia')return scInvia();
  if(b.dataset.tab){if(b.dataset.tab==='partite'&&ui.tab==='partite')PG.giorno='';return go(b.dataset.tab)} // ritoccando «Partite» si torna a stanotte
  if(b.dataset.giorno!==undefined)return pgScegli(b.dataset.giorno);
  if(b.dataset.gara!==undefined)return pgApri(b.dataset.gara);
  if(b.id==='pgOggi')return pgScegli(pgStanotte(),true);
  if(b.dataset.news!==undefined)return apriNotizia(b.dataset.news,b.dataset.chi);
  if(b.dataset.stella!==undefined){if(b.closest('#prefCerca'))ui.prefFilter='';return cambiaPreferito(b.dataset.stella)}
  if(b.dataset.vista!==undefined){ui.newsVista=b.dataset.vista;return render()}
  if(b.dataset.pchi!==undefined){
    ui.prefChi=ui.prefChi===b.dataset.pchi?'':b.dataset.pchi;
    const box=document.getElementById('nscroll');if(box)box.scrollTop=0; // un'altra scelta si legge dall'inizio
    return render();
  }
  if(b.dataset.prefpiu!==undefined){
    if(!PREF.size)return document.getElementById('prefFilter')?.focus(); // senza preferiti la ricerca è già aperta
    ui.prefPiu=!ui.prefPiu;ui.prefFilter='';render();
    if(ui.prefPiu)document.getElementById('prefFilter')?.focus();
    return;
  }
  if(b.dataset.riprovanews!==undefined){ARCH.errore=false;return caricaArchivio()}
  if(b.id==='lettoreChiudi')return chiudiNotizia();
  if(b.id==='schedaChiudi')return chiudiScheda();
  if(b.dataset.atleta!==undefined)return apriScheda(b.dataset.atleta,b.dataset.chi);
  if(b.dataset.riprova!==undefined)return caricaScheda(b.dataset.riprova);
  if(b.id==='campana')return toccoCampana();
  if(b.id==='notifSi')return attivaNotifiche();
  if(b.id==='notifNo'){notifMostra=false;segnaNotificheNo();return render()}
  if(b.id==='notifSpegni'){NOTIFICHE.spegni().then(s=>{NOTIF=s;notifMostra=false;segnaNotificheNo();render();toast('Notifiche disattivate')}).catch(()=>toast('Non riesco a disattivarle, riprova'));return}
  if(b.dataset.farole!==undefined){ui.faRole=b.dataset.farole;return render()}
  if(b.dataset.open!==undefined&&!b.matches('button')){ui.team=+b.dataset.open;return go('squadre')}
  if(b.dataset.team!==undefined){ui.team=+b.dataset.team;ui.edit=false;return render()}
  if(b.dataset.teamr!==undefined){ui.teamR=+b.dataset.teamr;return render()}
  if(b.dataset.editp!==undefined){ui.editP=+b.dataset.editp;return render()}
  if(b.dataset.udel!==undefined){if(AUTH.isOwner)rimuoviUtente(b.dataset.udel);return}
  if(b.dataset.ucod!==undefined){if(AUTH.isOwner)creaCodice(b.dataset.ucod);return}
  if(b.dataset.uinvia!==undefined){if(AUTH.isOwner)inviaCodice(b.dataset.uinvia);return}
  if(AUTH.ready&&!AUTH.isOwner&&(b.dataset.pubturno!==undefined||b.dataset.delturno!==undefined)){toast("Solo l'amministratore può modificare i dati");return}
  if(b.dataset.pubturno!==undefined){
    const n=+b.dataset.pubturno,en=calEntry(S.giornata),t=en.turni.find(x=>x.n===n);
    if(!t||ui.salvoVoti)return;
    if(!t.published)return pubblicaTurno(n);
    t.published=false;ui.calMsg='';save();render();toast(`Pubblicazione del turno ${n} annullata`);return}
  if(b.dataset.delturno!==undefined){
    const n=+b.dataset.delturno,en=calEntry(S.giornata);en.turni=en.turni.filter(x=>x.n!==n);
    if(en.matchups){Object.keys(en.matchups).forEach(k=>{if(en.matchups[k].turno===n)delete en.matchups[k]});if(!Object.keys(en.matchups).length)delete en.matchups}
    save();render();toast(`Turno ${n} eliminato`);return}
  if(b.dataset.delfoto!==undefined){
    if(AUTH.ready&&!AUTH.isOwner){toast("Solo l'amministratore può modificare i dati");return}
    const id=b.dataset.delfoto;
    if(ui.delFoto!==id){ui.delFoto=id;return render()} // primo tocco: chiede conferma
    const en=calEntry(b.dataset.g);en.photos=(en.photos||[]).filter(p=>String(p.id)!==id);
    ui.delFoto=null;ui.calMsg='';save();render();toast('Foto eliminata');
    try{const assets=window.claude&&await claude.use('assets');if(assets&&assets.delete)await assets.delete(id)}catch(err){}
    return}
  if(b.id==='autoTurni'||b.id==='autoNo'||b.id==='autoSalva'){
    if(AUTH.ready&&!AUTH.isOwner)return;
    if(b.id==='autoTurni')return autoCarica();
    if(b.id==='autoNo'){ui.auto=null;return render()}
    return autoSalva()}
  if(b.dataset.pen!==undefined){return cambiaPenalita(b.dataset.pen,+b.dataset.d)}
  if(b.id==='penViste'){const q=penalitaNuove().map(v=>String(v.quando)).sort().pop();try{if(q)localStorage.setItem('fantanba-penalita-viste',q)}catch(e){}return render()}
  if(MUT_IDS.has(b.id)&&AUTH.ready&&!AUTH.isOwner){toast("Solo l'amministratore può modificare i dati");return}
  switch(b.id){
    case 'esciBtn':return window.FANTA.signOut();
    case 'addUtente':return aggiungiUtente();
    case 'previewGuestBtn':case 'exitPreview':togglePreviewGuest();return;
    case 'exVoti':return exportImg('voti');
    case 'exTeam':return exportImg('formazione',ui.team);
    case 'exRose':return exportImg('rose',ui.teamR);
    case 'faDl':return faExport();
    case 'exClass':return exportImg('class');
    case 'exDay':return exportImg('class','day');
    case 'exClass2':return exportImg('class','gen');
    case 'shotClose':{const o=$('#shot');if(o)o.remove();return}
    case 'shotSave':{
      let ok=false;
      try{const d=window.claude&&await window.claude.use('downloads');
        if(d){const bl=await new Promise(r=>shot.cv.toBlob(r,'image/png'));await d.save({filename:shot.name,data:bl});ok=true}}catch(e){}
      if(!ok)toast("Tieni premuta l'immagine per salvarla");return}
    case 'editRose':ui.editRose=!ui.editRose;ui.editP=null;return render();
    case 'addP':ui.editP='new';return render();
    case 'cancelP':ui.editP=null;return render();
    case 'saveP':{
      const nm=$('#rp-n').value.trim();if(!nm){toast('Inserisci il nome');return}
      const team=S.teams[ui.teamR],arr=S.rose[team.name];
      const rec={n:nm,t:$('#rp-t').value.trim().toUpperCase(),r:SECS.find(s=>s[0]===$('#rp-s').value)[2],p:$('#rp-p').value===''?'':Number($('#rp-p').value),s:$('#rp-s').value};
      if(ui.editP==='new')arr.push(rec);
      else{const old=arr[ui.editP].n;arr[ui.editP]=rec;
        if(norm(old)!==norm(nm)){
          const ren=n=>norm(n)===norm(old)?nm:n,rinomina=t=>{t.starters=t.starters.map(ren);t.bench=t.bench.map(ren);if(t.rif){t.rif.starters=t.rif.starters.map(ren);t.rif.bench=t.rif.bench.map(ren)}if(norm(t.coach)===norm(old))t.coach=nm};
          const via=sospesi().get(norm(old)),prima=via&&S.teams.find(x=>x.name===via.da); // scambiato a giornata in corso: è ancora nella formazione di chi l'ha ceduto
          rinomina(team);if(prima&&prima!==team)rinomina(prima);
          (S.passaggi||[]).forEach(x=>{if(norm(x.n)===norm(old)){x.n=nm;if(x.p)x.p.n=nm}})}}
      ui.editP=null;save();render();toast('Rosa aggiornata');return}
    case 'delP':{const team=S.teams[ui.teamR];S.rose[team.name].splice(ui.editP,1);ui.editP=null;save();render();toast('Giocatore eliminato');return}
    case 'addBox':{const ta=$('#paste');addFromText(ta.value);ui.paste='';render();return}
    case 'clearBox':{if(S.box.length){S.boxUndo=snapshotBox();faSnapshot()}faState(S).cur={};S.box=[];S.gameResults={};indexBox();ui.msg='Boxscore svuotato.';save();return render();}
    case 'undoBox':{const u=S.boxUndo;if(!u)return;restoreBoxSnapshot(u);faRestore();S.boxUndo=null;ui.msg='Ultima modifica al boxscore annullata.';save();render();toast('Modifica annullata');return}
    case 'closeBtn':return ui.salvoVoti?undefined:preparaChiusura();
    case 'closeNo':ui.confirm=false;ui.avvisoChiusura='';return render();
    case 'closeYes':{
      const res=dayResults().sort((a,b)=>b.total-a.total);
      S.undo={giornata:S.giornata,standings:clone(S.standings),box:S.box,gameResults:clone(S.gameResults||{}),coach:S.teams.map(t=>t.coachPts),histLen:(S.history||[]).length,formazioni:S.teams.map(t=>({starters:t.starters.slice(),bench:t.bench.slice(),coach:t.coach,captain:t.captain??0,rif:t.rif||null,recuperata:t.recuperata||null,recuperataDa:t.recuperataDa||null}))};
      res.forEach(r=>{S.standings[r.name]=(Number(S.standings[r.name])||0)+r.lp});
      S.history=(S.history||[]).concat([{giornata:S.giornata,rows:res.map(r=>({name:r.name,total:Math.round(r.total*100)/100,rank:r.rank,lp:r.lp}))}]);
      S.giornata++;calEntry(S.giornata).apertura=new Date().toISOString();
      // i passaggi della giornata appena chiusa servono ad «Annulla chiusura»
      S.passaggi=(S.passaggi||[]).filter(x=>x.g>=S.giornata-1);
      // per la nuova giornata: via boxscore, punti allenatori e formazioni
      S.box=[];S.gameResults={};indexBox();faClose();S.teams.forEach(t=>t.coachPts='');svuotaFormazioni();
      ui.edit=false;ui.confirm=false;ui.avvisoChiusura='';ui.msg='';save();syncAllFormations();render();toast('Giornata chiusa. Classifica aggiornata, formazioni azzerate.');return}
    case 'undoBtn':{
      const u=S.undo;S.giornata=u.giornata;S.standings=u.standings;S.box=u.box;S.gameResults=u.gameResults||{};indexBox();
      S.teams.forEach((t,i)=>t.coachPts=u.coach[i]);if(u.formazioni)S.teams.forEach((t,i)=>Object.assign(t,clone(u.formazioni[i])));S.history=(S.history||[]).slice(0,u.histLen);S.undo=null;faReopen();
      save();syncAllFormations();render();toast('Chiusura annullata.');return}
    case 'editBtn':ui.edit=!ui.edit;return render();
    case 'editTot':ui.editTot=!ui.editTot;return render();
    case 'mkBackup':ui.backup=JSON.stringify(S);return render();
    case 'cpBackup':{
      const txt=ui.backup||JSON.stringify(S);ui.backup=txt;
      const done=()=>toast('Copiato negli appunti');
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,()=>{render();const t=$('#backup');t.select();toast('Seleziona e copia il testo')});
      else{render();const t=$('#backup');t.select();toast('Seleziona e copia il testo')}
      return}
    case 'doImport':{
      const txt=$('#backup').value;
      try{const s=JSON.parse(txt);if(!s.teams||s.teams.length!==8||!s.standings)throw 0;if(!s.rose)s.rose=clone(DATA.rose);if(!s.credits)s.credits=clone(DATA.credits||{});if(!s.usernames)s.usernames={};if(!s.gameResults)s.gameResults={};if(!s.injuries)s.injuries=[];if(!s.injuriesUpdated)s.injuriesUpdated='';if(!s.injuriesUpdatedISO)s.injuriesUpdatedISO='';if(!s.calendar)s.calendar={};if(!s.fa)s.fa={roles:faState(S).roles};faState(s);S=s;S.teams.forEach(migrateTeam);indexBox();save();syncAllFormations();ui.backup='';render();toast('Dati importati');}
      catch(err){toast('Testo di backup non valido')}
      return}
    case 'resetBtn':ui.confirmReset=true;return render();
    case 'resetNo':ui.confirmReset=false;return render();
    case 'resetYes':{const keepRoles=faState(S).roles,keepInj=S.injuries,keepInjU=S.injuriesUpdated,keepInjISO=S.injuriesUpdatedISO,keepInjA=S.injuriesAuto;S=fresh();S.injuries=keepInj||[];S.injuriesUpdated=keepInjU||'';S.injuriesUpdatedISO=keepInjISO||'';S.injuriesAuto=keepInjA;S.teams.forEach(migrateTeam);faState(S).roles=keepRoles;indexBox();ui.confirmReset=false;ui.msg='';save();syncAllFormations();render();toast('Dati iniziali ripristinati');return;}
    case 'doTrade':{
      const ta=ui.trade.teamA,tb=ui.trade.teamB;
      const teamA=S.teams[ta],teamB=S.teams[tb];
      const rA=S.rose[teamA.name]||(S.rose[teamA.name]=[]),rB=S.rose[teamB.name]||(S.rose[teamB.name]=[]);
      const idxA=[...ui.trade.selA].sort((x,y)=>y-x),idxB=[...ui.trade.selB].sort((x,y)=>y-x);
      if(!idxA.length&&!idxB.length){toast('Seleziona almeno un giocatore da scambiare');return}
      const prevA=clone(rA),prevB=clone(rB);
      const outA=idxA.map(i=>rA.splice(i,1)[0]);
      const outB=idxB.map(i=>rB.splice(i,1)[0]);
      outA.forEach(p=>rB.push(p));
      outB.forEach(p=>rA.push(p));
      const aperta=giornataAperta(),id='a'+Date.now();
      S.passaggi=(S.passaggi||[]).filter(x=>x.g>=S.giornata-1).concat([[outA,teamA,teamB],[outB,teamB,teamA]].flatMap(([l,da,a])=>l.map(p=>({id,g:S.giornata,ap:aperta,n:p.n,da:da.name,a:a.name,p:clone(p)}))));
      const warn=[]; // a giornata aperta nessuno va sostituito: per questa giornata resta dov'è
      if(!aperta){
        outA.forEach(p=>{if(inLineup(teamA,p.n))warn.push(p.n)});
        outB.forEach(p=>{if(inLineup(teamB,p.n))warn.push(p.n)});
      }
      S.lastTrade={teamAName:teamA.name,teamBName:teamB.name,prevA,prevB,id};
      ui.trade.selA=new Set();ui.trade.selB=new Set();ui.trade.warn=warn;
      save();render();
      toast(`Scambio eseguito: ${outA.length} ${outA.length===1?'giocatore':'giocatori'} a ${teamB.name}, ${outB.length} a ${teamA.name}.${aperta?` In formazione dalla giornata ${S.giornata+1}.`:''}`);
      return}
    case 'undoTrade':{
      const lt=S.lastTrade;if(!lt)return;
      S.rose[lt.teamAName]=lt.prevA;S.rose[lt.teamBName]=lt.prevB;
      if(lt.id)S.passaggi=(S.passaggi||[]).filter(x=>x.id!==lt.id);
      S.lastTrade=null;ui.trade.warn=[];save();render();toast('Scambio annullato');return}
    case 'applyLineups':{
      const txt=$('#lineupPaste').value;
      if(!txt.trim()){toast('Incolla prima il testo delle formazioni');return}
      const msg=applyLineups(txt);
      S.teams.forEach(migrateTeam);S.teams.forEach((t,i)=>riallinea(i));
      ui.lineupMsg=msg;ui.lineupPaste='';save();syncAllFormations();render();toast('Formazioni applicate');return}
    case 'applyInjuries':{
      const txt=$('#injuryPaste').value;
      if(!txt.trim()){toast('Incolla prima il testo dell\'injury report');return}
      const{list,warn}=parseInjuries(txt);
      if(!list.length){ui.injuryMsg='Nessuna riga riconosciuta: controlla il formato (Team,Player,Pos,Updated,Injury,Status).';save();render();return}
      S.injuries=list;
      S.injuriesUpdatedISO=new Date().toISOString();
      S.injuriesUpdated=new Date().toLocaleString('it-IT',{dateStyle:'short',timeStyle:'short'});
      S.injuriesAuto=false;
      ui.injuryMsg=`Importati ${list.length} giocatori.`+(warn.length?' '+warn.length+' righe scartate: '+warn.slice(0,5).join('; ')+(warn.length>5?'…':''):'');
      ui.injuryPaste='';save();render();toast('Injury report aggiornato');return}
    case 'clearInjuries':S.injuries=[];S.injuriesUpdated='';S.injuriesUpdatedISO='';S.injuriesAuto=false;ui.injuryMsg='';save();render();toast('Injury report svuotato');return;
    case 'applyNumbers':{
      const txt=$('#numPaste').value;
      if(!txt.trim()){toast('Incolla prima l\'elenco dei numeri');return}
      if(looksLikeNbaRosterText(txt)){
        const{entriesFound,appliedNums,mismatches}=applyNbaRoster(txt);
        if(!entriesFound){ui.numMsg='Ho riconosciuto il testo come pagina nba.com/players ma non ho trovato righe giocatore valide.';render();toast('Nessun dato riconosciuto');return}
        ui.numMsg=`Letti ${entriesFound} giocatori da nba.com/players, numero aggiornato per ${appliedNums} delle vostre rose.`
          +(mismatches.length?`\nSquadra NBA diversa da quella in rosa (${mismatches.length}): `+mismatches.slice(0,15).join('; ')+(mismatches.length>15?'…':''):'\nNessuna discrepanza di squadra trovata.');
        if(appliedNums)save();
        ui.numPaste='';render();toast('Numeri importati da nba.com');return}
      const{applied,warn}=parseNumbers(txt);
      ui.numMsg=applied?`Numero aggiornato per ${applied} giocatori.`+(warn.length?' '+warn.length+' righe scartate: '+warn.slice(0,5).join('; ')+(warn.length>5?'…':''):''):'Nessun numero applicato: controlla il formato (SquadraNBA,Giocatore,Numero oppure Giocatore,Numero).'+(warn.length?' '+warn.slice(0,5).join('; '):'');
      if(applied){ui.numPaste='';save()}
      render();toast(applied?'Numeri importati':'Nessun numero riconosciuto');return}
    case 'addTurno':{
      const at=parseLocalInput($('#newTurnoAt').value);
      if(!at){toast('Scegli data e ora');return}
      const en=calEntry(S.giornata),n=en.turni.reduce((m,x)=>Math.max(m,x.n),0)+1; // sempre un turno nuovo
      en.turni.push({n,lockAt:at.toISOString(),published:false});
      save();render();toast(`Turno ${n} aggiunto`);return}
  }
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='csvFile')return;
  if(AUTH.ready&&!AUTH.isOwner){toast("Solo l'amministratore può modificare i dati");e.target.value='';return}
  const files=[...e.target.files];let all=[],names=0,games=0;const perFile=[],cambi=[];
  const pre=snapshotBox();
  for(const f of files){try{const txt=await f.text();const l=parseBox(txt);if(l.length){all=all.concat(l);names++;perFile.push([l,boxDate(f.name)||boxDate(txt)])}cambi.push(...faBoxTeams(txt,boxDate(f.name)||boxDate(txt)));games+=mergeGames(parseGames(txt))}catch(err){}}
  e.target.value='';
  if(games)applyAutoCoach();
  if(!all.length){ui.msg='Nessun giocatore riconosciuto nei file caricati.';save();render();return}
  const add=mergeBox(all,false);S.boxUndo=pre;faSnapshot();perFile.forEach(([l,d])=>faTrack(l,d));ui.msg=`Letti ${names} file, ${add} giocatori nuovi. Totale ${nPlayers().a} giocatori.`+(games?` Punti allenatori calcolati per ${games*2} squadre NBA.`:'')+(cambi.length?` Cambio squadra: ${cambi.join(', ')}.`:'');save();render();
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='calPhoto')return;
  if(AUTH.ready&&!AUTH.isOwner){toast("Solo l'amministratore può modificare i dati");e.target.value='';return}
  const file=e.target.files[0];e.target.value='';
  if(file)handleCalPhoto(file);
});
async function handleCalPhoto(file){
  ui.calBusy=true;ui.calMsg='Carico la foto…';render();
  try{
    try{
      const assets=window.claude&&await claude.use('assets');
      if(assets){const up=await assets.upload(file);calEntry(S.giornata).photos.push({id:up.id,url:up.url,uploadedAt:new Date().toISOString()})}
    }catch(e){throw new Error('upload')}
    const sample=window.claude&&await claude.use('sample');
    if(!sample)throw new Error('no-sample');
    const limits=await sample.limits();
    if(!limits||!limits.images)throw new Error('no-images');
    const oggi=new Date().toLocaleDateString('it-IT',{year:'numeric',month:'2-digit',day:'2-digit'});
    const legenda=Object.keys(TEAM_COLORS).map(c=>`${c}=${TEAM_FULLNAMES[c]||c}`).join(', ');
    const prompt=`Questa immagine mostra il calendario di una giornata di fantabasket NBA, diviso in sezioni intitolate "Turno 1", "Turno 2", ecc. Ogni sezione elenca alcune partite NBA con data (formato giorno/mese, GG/MM), orario (formato 24 ore, ora italiana), squadra di casa e squadra in trasferta. Oggi è il ${oggi}: le partite del calendario sono sempre nei giorni vicini a oggi, usa questa informazione per dedurre l'anno corretto, dato che l'immagine di solito non lo mostra.

Fai due cose:
1) Per ciascuna sezione "Turno N" presente nell'immagine, individua la PRIMA partita elencata in quella sezione (quella più in alto): data e orario.
2) Per ciascuna squadra NBA che compare nell'immagine, in qualunque turno, indica in quale turno gioca la partita che conta per lei, se in casa o in trasferta, e la squadra avversaria in quella partita. Attenzione: la stessa squadra può comparire in più turni della stessa giornata, ma in un turno successivo al primo può apparire scritta in modo sbiadito/grigio invece che a colori: in quel caso quella partita NON conta per quella squadra (conta solo la sua apparizione a colori, in un turno precedente), quindi scartala e non includerla. Includi una sola voce per squadra: quella del turno in cui appare a colori/per esteso.
In ogni riga le due squadre sono disposte come "trasferta a sinistra, casa a destra" (il logo di ciascuna squadra è sul bordo esterno vicino al proprio nome): usa questa disposizione per decidere "sede", a meno che l'immagine non indichi esplicitamente il contrario (es. una scritta "@", "vs" o un'etichetta casa/trasferta che dice altro).

Per ogni squadra e per il suo avversario, indica SEMPRE sia la sigla a 3 lettere sia il nome per esteso, usando ESATTAMENTE una di queste 30 sigle NBA (non inventarne altre): ${legenda}.

Rispondi SOLO con un JSON in questo formato esatto, senza altro testo: {"turni":[{"n":1,"data":"AAAA-MM-GG","ora":"HH:MM"}],"squadre":[{"sigla":"TOR","squadra":"Toronto Raptors","turno":1,"sede":"casa","siglaAvversario":"NOP","avversario":"New Orleans Pelicans"}]}`;
    const result=await sample.json(prompt,{images:[file]});
    const en=calEntry(S.giornata);
    let countTurni=0;
    if(result&&Array.isArray(result.turni)){
      result.turni.forEach(x=>{
        const n=+x.n;if(!n||!x.data||!x.ora)return;
        const [y,mo,d]=String(x.data).split('-').map(Number),[hh,mi]=String(x.ora).split(':').map(Number);
        if(!y||!mo||!d||isNaN(hh)||isNaN(mi))return;
        const lockAt=romeLocalToUTC(y,mo,d,hh,mi).toISOString();
        const existing=en.turni.find(t=>t.n===n);
        if(existing)existing.lockAt=lockAt;else en.turni.push({n,lockAt,published:false});
        countTurni++;
      });
      en.turni.sort((a,b)=>a.n-b.n);
    }
    const validCode=s=>{const c=String(s||'').trim().toUpperCase();return TEAM_COLORS[c]?c:null};
    let triedSquadre=0,countSquadre=0;
    if(result&&Array.isArray(result.squadre)){
      triedSquadre=result.squadre.length;
      const matchups={};
      result.squadre.forEach(x=>{
        const n=+x.turno;if(!n)return;
        const code=validCode(x.sigla)||teamAbbrFromName(x.squadra);
        if(!code)return;
        const oppCode=validCode(x.siglaAvversario)||teamAbbrFromName(x.avversario);
        matchups[code]={turno:n,home:/casa/i.test(x.sede||''),opp:oppCode||String(x.avversario||'').trim()};
        countSquadre++;
      });
      if(countSquadre)en.matchups=matchups;
    }
    if(!countTurni&&!countSquadre)throw new Error('empty');
    const parts=[countTurni?`${countTurni} turni`:'',countSquadre?`${countSquadre} squadre`:''].filter(Boolean).join(' e ');
    ui.calMsg=`Letti ${parts} dalla foto.`;
    if(triedSquadre&&!countSquadre)ui.calMsg+=' Non sono riuscito a riconoscere le squadre e gli avversari in modo affidabile: riprova con una foto più nitida/ravvicinata.';
    else if(!triedSquadre)ui.calMsg+=' Non ho trovato informazioni su squadre e avversari in questa foto.';
    ui.calMsg+=' Controlla i dettagli qui sotto.';
  }catch(err){
    ui.calMsg=err&&err.message==='upload'?'Foto non caricata, riprova.':"Foto caricata. Ora compila i turni qui sotto.";
  }
  ui.calBusy=false;save();render();
}
/* ---------- lightbox: foto del calendario a schermo intero ---------- */
document.getElementById('lightbox').addEventListener('click',()=>{
  $('#lightbox').hidden=true;$('#lightboxImg').src='';
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!$('#lightbox').hidden){$('#lightbox').hidden=true;$('#lightboxImg').src=''}
});
document.addEventListener('paste',e=>{
  if(e.target.id!=='paste')return;
  if(AUTH.ready&&!AUTH.isOwner)return;
  setTimeout(()=>{const ok=addFromText(e.target.value);ui.paste='';render();toast(ok?ui.msg:'Testo non riconosciuto')},30);
});
document.addEventListener('input',e=>{
  if(e.target.id==='paste')ui.paste=e.target.value;
  if(e.target.id==='lineupPaste')ui.lineupPaste=e.target.value;
  if(e.target.id==='injuryPaste')ui.injuryPaste=e.target.value;
  if(e.target.id==='numPaste')ui.numPaste=e.target.value;
  if(e.target.id==='injuryFilter'){ui.injuryFilter=e.target.value;render()}
  if(e.target.id==='scCrediti'){ui.scCrediti=e.target.value.replace(/\D/g,'').slice(0,3);render()}
  if(e.target.id==='newsFilter'){ui.newsFilter=e.target.value;const el=document.getElementById('newsBody');if(el)el.innerHTML=newsTable()}
  if(e.target.id==='prefFilter'){ui.prefFilter=e.target.value;const el=document.getElementById('prefCerca');if(el)el.innerHTML=prefSuggeriti()}
  if(e.target.id==='faFilter'){ui.faFilter=e.target.value;const el=document.getElementById('faList');if(el)el.innerHTML=faRowsHtml(faFiltered(faList()))}
});
document.addEventListener('change',e=>{
  const t=e.target;
  if(AUTH.ready&&!AUTH.isOwner&&recuperata(S.teams[ui.team])&&(t.dataset.cap!==undefined||t.dataset.slot!==undefined)){toast('Formazione recuperata: è bloccata per tutta la giornata');render();return}
  const ownTeam=!AUTH.isOwner&&canEditTeam(ui.team)&&!lineupsLockedForUsers();
  if(AUTH.ready&&!AUTH.isOwner&&!ownTeam&&(t.dataset.cap!==undefined||t.dataset.slot!==undefined)){toast("Solo l'amministratore può modificare i dati");return}
  if(AUTH.ready&&!AUTH.isOwner&&(t.dataset.cred!==undefined||t.dataset.coach!==undefined||t.dataset.tot!==undefined||t.dataset.turnoat!==undefined)){toast("Solo l'amministratore può modificare i dati");return}
  if(t.dataset.fapos!==undefined){
    if(AUTH.ready&&!AUTH.isOwner){toast("Solo l'amministratore può modificare i dati");return}
    const f=faState(S),k=t.dataset.fapos,r=faBaseMap().get(k),base=r?FA_ROLES[r[2]]||'':'';
    if(t.value===base)delete f.roles[k];else f.roles[k]=t.value;
    save();render();return}
  if(t.id==='autoInizio'){if(ui.auto&&ui.auto.giorni){ui.auto.inizio=t.value;render()}return}
  if(t.dataset.turnoat!==undefined){
    const n=+t.dataset.turnoat,at=parseLocalInput(t.value),en=calEntry(S.giornata),turno=en.turni.find(x=>x.n===n);
    if(turno&&at){turno.lockAt=at.toISOString();save();render();toast(`Orario del turno ${n} aggiornato`)}
    return}
  if(t.dataset.cap!==undefined){const sq=S.teams[ui.team],prima=calcTeam(sq,true).total,nome=sq.starters[+t.dataset.cap];
    if(hasPlayed(nome)&&+t.dataset.cap!==(sq.captain??0)&&!eraCapitano(sq,nome)){toast('La sua partita è già passata: non può diventare capitano');render();return}
    fissaRiferimento(sq);sq.captain=+t.dataset.cap;save();render();toastTotale(sq,prima);syncTeamFormation(ui.team);return}
  if(t.dataset.cred!==undefined){S.credits[t.dataset.cred]=t.value===''?null:Number(t.value);save();render();return}
  if(t.id==='teamA'){ui.trade.teamA=+t.value;ui.trade.selA=new Set();if(ui.trade.teamA===ui.trade.teamB){ui.trade.teamB=(ui.trade.teamA+1)%S.teams.length;ui.trade.selB=new Set()}ui.trade.warn=[];return render()}
  if(t.id==='teamB'){ui.trade.teamB=+t.value;ui.trade.selB=new Set();if(ui.trade.teamB===ui.trade.teamA){ui.trade.teamA=(ui.trade.teamB+1)%S.teams.length;ui.trade.selA=new Set()}ui.trade.warn=[];return render()}
  if(t.dataset.tsel){
    const[side,ix]=t.dataset.tsel.split(':');const n=+ix;
    const set=side==='A'?ui.trade.selA:ui.trade.selB;
    if(set.has(n))set.delete(n);else set.add(n);
    return render();
  }
  if(t.dataset.coach!==undefined){S.teams[+t.dataset.coach].coachPts=t.value===''?'':Number(t.value);save();render()}
  else if(t.dataset.tot!==undefined){S.standings[t.dataset.tot]=Number(t.value)||0;save();render()}
  else if(t.dataset.slot){
    const [f,i]=t.dataset.slot.split(':');const team=S.teams[ui.team];const v=t.value;
    const en=calEntry(S.giornata),totPrima=calcTeam(team,true).total;
    if(f==='coach'){
      if(!AUTH.isOwner&&en.frozen){toast("L'allenatore non può più cambiare per questa giornata");return}
      team.coach=v;
    }else{
      if(!AUTH.isOwner&&rosaScelta(ui.team)&&!rosaScelta(ui.team).has(norm(v))){
        toast('Questo giocatore non faceva parte della rosa scelta prima del turno 1');return;
      }
      fissaRiferimento(team);
      const next=lineupMove(team,f,+i,v,!AUTH.isOwner||ui.team===MY_TEAM);
      if(!next){toast('Spostamento non ammesso');render();return}
      Object.assign(team,next);
    }
    riallinea(ui.team);save();render();toastTotale(team,totPrima);
    syncTeamFormation(ui.team);
  }
});
/* se arriva una nuova versione mentre la pagina è aperta, si riparte da dove si era */
const HOT_KEYS=['tab','team','teamR','paste','lineupPaste','injuryPaste','numPaste','injuryFilter','newsFilter','newsVista','prefFilter','prefChi','prefPiu','faFilter','faRole','scVista','scA','scOffre','scChiede','scCrediti','scVerso'];
try{window.claude?.hot?.snapshot(()=>Object.fromEntries(HOT_KEYS.map(k=>[k,ui[k]])))}catch(e){}
function start(saved){
  HOT_KEYS.forEach(k=>{if(saved&&saved[k]!==undefined)ui[k]=saved[k]});
  const vista=leggiVista();
  if(vista){
    VISTA_CAMPI.forEach(k=>{if(vista[k]!==undefined)ui[k]=vista[k]});
    if(!TABS.some(([k])=>k===ui.tab))ui.tab='voti';
    anteprima=!!vista.anteprima;
    myTeamJumped=true; // la squadra che si stava guardando non viene sostituita dalla propria
  }
  if(SCHEDE_AVVISO.includes(window.FANTA_VAI))ui.tab=window.FANTA_VAI;
  if(window.FANTA_VAI==='scambi')ui.scVista='proposte';
  indexBox();crAllineaReport();crCalcola();render();
  crLeggi();
  bootCloud();
  leggiNotifiche();
  leggiPreferiti();
  if(SCAMBI){leggiScambi();SCAMBI.ascolta(leggiScambi)}
  if(ui.tab==='partite')pgCarica();
  if(String(window.FANTA_VAI||'').startsWith('news:'))vaiDaAvviso(window.FANTA_VAI);
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
// orologio: niente qui dipende da un click o da un dato nuovo, quindi senza questo timer il blocco
// di un turno (o lo sblocco) non apparirebbe finché non succede qualcos'altro sulla pagina
setInterval(()=>{
  ensureRosterFreeze();
  if(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('#view'))return;
  if(ui.tab==='squadre'||ui.tab==='calendario')render();
},30000);
// le croci della condizione fisica: ogni minuto, e appena si torna sull'app
setInterval(()=>{if(document.visibilityState==='visible'){crLeggi();leggiScambi()}},60000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){crLeggi();leggiScambi()}});

/* ---------- cloud: identità amministratore + dati condivisi in tempo reale ---------- */
async function bootCloud(){
  if(typeof window.claude==='undefined'||!window.claude.use){
    AUTH.ready=true;AUTH.isOwner=true;applyReadOnlyUI();renderRole();
    return;
  }
  let user=null,db=null;
  try{user=await claude.use('user')}catch(e){}
  try{db=await claude.use('db')}catch(e){}
  AUTH.ready=true;
  try{AUTH.isOwner=user?!!(await user.isOwner()):true}catch(e){AUTH.isOwner=true}
  REAL_IS_OWNER=AUTH.isOwner;
  try{MY_ID=user?await user.id():null}catch(e){MY_ID=null}
  MY_TEAM=window.FANTA.team;
  anteprima=REAL_IS_OWNER&&anteprima&&!modificheInSospeso();
  if(anteprima){AUTH.isOwner=false;render()} // si stava provando come utente: si continua così
  applyReadOnlyUI();renderRole();
  if(!db)return;
  try{
    db.doc('league/state').onSnapshot(snap=>{
      if(!snap.exists){
        AUTH.noData=!AUTH.isOwner;
        if(AUTH.isOwner)pushState();
        renderRole();
        return;
      }
      AUTH.noData=false;
      if(AUTH.isOwner&&!snap.metadata.external){renderRole();return}
      const remote=clone(snap.data());
      if(!remote||!remote.teams||remote.teams.length!==8)return;
      const mioFa=S.fa;
      // uno scambio ha cambiato le rose: le scelte fatte per posizione (scambio diretto, giocatore in modifica) non valgono più
      if((remote.nScambi||0)!==(S.nScambi||0)){ui.trade.selA=new Set();ui.trade.selB=new Set();ui.trade.warn=[];ui.editP=null}
      S=remote;
      S.fa=REAL_IS_OWNER?mioFa:clone(FA_REMOTE||{});faState(S);
      S.teams.forEach(migrateTeam);
      applyFormDocsToS();
      faSyncRose();
      indexBox();
      crAllineaReport();crCalcola();
      render();
    },()=>{});
  }catch(e){}
  try{
    db.doc('league/fa').onSnapshot(snap=>{
      if(!snap.exists||(REAL_IS_OWNER&&!snap.metadata.external))return;
      FA_REMOTE=clone(snap.data());
      S.fa=REAL_IS_OWNER?{...S.fa,...clone(FA_REMOTE)}:clone(FA_REMOTE);faState(S);
      nbaApply();
    },()=>{});
  }catch(e){}
  try{
    db.collection('league').onSnapshot(qs=>{
      const nd=qs.docs.find(d=>d.id==='news'&&d.exists),news=nd?nd.data():null;
      if(news&&(!NEWS||news.at!==NEWS.at)){NEWS={...news,items:(news.items||[]).filter(daMostrare)};if(ui.tab==='news')render();crLeggi()}
      const altro=JSON.stringify(qs.docs.filter(d=>d.id!=='news').map(d=>[d.id,d.data()]));
      if(altro===newsAltro)return; // sono cambiate solo le news
      newsAltro=altro;
      const notte=[];let mosse=null,pen=null,inf=null;
      qs.docs.forEach(d=>{if(!d.exists)return;if(/^nba\d+$/.test(d.id))notte.push([+d.id.slice(3),d.data()]);else if(d.id==='mosse')mosse=d.data();else if(d.id==='penalita')pen=d.data();else if(d.id==='infortuni')inf=d.data()});
      if(inf&&(!INF||inf.updated!==INF.updated)){INF=inf;if(crAllineaReport()&&ui.tab==='infortuni')render();crCalcola()}
      if(JSON.stringify(pen)!==JSON.stringify(PEN)){PEN=pen;render()}
      NBA_LIVE=nbaParse(notte.sort((a,b)=>a[0]-b[0]).map(x=>x[1]));NBA_MOVES=nbaParseMoves(mosse);
      nbaApply();
    },()=>{});
  }catch(e){}
  try{
    db.collection('formations').onSnapshot(qs=>{
      const docs={};
      qs.docs.forEach(d=>{if(d.exists)docs[d.id]=d.data()});
      FORM_DOCS=docs;
      FORM_READY=true;
      applyFormDocsToS();
      S.teams.forEach(migrateTeam);
      indexBox();
      renderRole();
      render();
      if(AUTH.isOwner)votiRecupera();
    },()=>{});
  }catch(e){}
}
function applyFormDocsToS(){
  Object.keys(FORM_DOCS).forEach(id=>{
    const d=FORM_DOCS[id];
    if(!d||!S.teams[d.teamIndex]||id!=='t'+d.teamIndex)return;
    const team=S.teams[d.teamIndex];
    if(Array.isArray(d.starters)&&d.starters.length===team.starters.length)team.starters=d.starters.slice();
    if(Array.isArray(d.bench))team.bench=d.bench.slice();
    if(typeof d.coach==='string')team.coach=d.coach;
    if(typeof d.captain==='number')team.captain=d.captain;
    if('rif' in d)team.rif=d.rif;
    if('recuperata' in d){team.recuperata=d.recuperata;team.recuperataDa=d.recuperataDa}
  });
}
let formPushBusy={},formPushAgain={};
function formDoc(i){const t=S.teams[i];return{teamIndex:i,starters:clone(t.starters),bench:clone(t.bench),coach:t.coach,captain:t.captain??0,rif:t.rif||null,recuperata:t.recuperata||null,recuperataDa:t.recuperataDa||null,updatedAt:new Date().toISOString()}}
// dopo un cambio dell'amministratore a tutte le squadre: aggiorna anche le formazioni di chi ha scelto la squadra
function syncAllFormations(){
  if(!AUTH.isOwner||!(window.claude&&window.claude.use))return;
  const righe=Object.entries(FORM_DOCS).filter(([,d])=>d&&S.teams[d.teamIndex]).map(([id,d])=>[id,formDoc(d.teamIndex)]);
  righe.forEach(([id,d])=>{FORM_DOCS[id]=d});
  if(righe.length)claude.use('db').then(db=>db&&righe.forEach(([id,d])=>db.doc('formations/'+id).set(d).catch(()=>toast('Formazione non salvata online, riprova')))).catch(()=>{});
}
async function syncTeamFormation(teamIndex){
  if(typeof window.claude==='undefined'||!window.claude.use)return;
  let targetId=null;
  if(AUTH.isOwner){
    targetId=Object.keys(FORM_DOCS).find(id=>FORM_DOCS[id]&&FORM_DOCS[id].teamIndex===teamIndex)||null;
    if(!targetId)return;
  }else{
    if(MY_TEAM!==teamIndex||!MY_ID)return;
    targetId=MY_ID;
  }
  const salvata=FORM_DOCS[targetId];
  FORM_DOCS[targetId]=formDoc(teamIndex); // subito, così una rilettura non riporta la formazione di prima
  if(formPushBusy[targetId]){formPushAgain[targetId]=true;return}
  formPushBusy[targetId]=true;
  try{
    const db=await claude.use('db');
    if(db)await db.doc('formations/'+targetId).set(FORM_DOCS[targetId]);
  }catch(e){
    if(salvata){FORM_DOCS[targetId]=salvata;applyFormDocsToS();render()}
    toast('Cambio non salvato: gli altri non lo vedono. Riprova o chiedi all\'amministratore');
  }
  formPushBusy[targetId]=false;
  if(formPushAgain[targetId]){formPushAgain[targetId]=false;syncTeamFormation(teamIndex)}
}
async function caricaUtenti(){
  if(ui.utentiBusy)return;ui.utentiBusy=true;
  try{ui.utenti=await window.FANTA.utenti.elenco();ui.utentiErr=''}catch(e){ui.utentiErr='Elenco non disponibile.'}
  ui.utentiBusy=false;ui.utentiAt=Date.now();render();
}
function codiceLeggibile(c){return c.slice(0,4)+'-'+c.slice(4)}
function cardUtenti(){
  if(!AUTH.isOwner)return '';
  if(!ui.utentiBusy&&(!ui.utentiAt||Date.now()-ui.utentiAt>20000))setTimeout(caricaUtenti,0);
  const opz=sel=>'<option value="">Nessuna squadra</option>'+S.teams.map((x,j)=>`<option value="${j}"${sel===j?' selected':''}>${esc(x.name)}</option>`).join('');
  const u=ui.utenti||[];
  const senza=S.teams.filter((x,i)=>!u.some(r=>r.team===i)).map(x=>esc(x.name));
  const righe=u.map((r,i)=>{
    const stato=r.codice?'codice da usare: <b>'+esc(codiceLeggibile(r.codice))+'</b>':r.attivato?'password creata':'non ha ancora la password';
    return `<div class="li"><div class="pos">${i+1}</div><div class="nm" style="min-width:0">${esc(r.email)}<div class="det">${r.is_admin?'amministratore · ':''}${stato}</div>
    <div class="row" style="margin-top:6px"><select class="grow" data-uteam="${esc(r.email)}" aria-label="Squadra di ${esc(r.email)}">${opz(r.team)}</select></div>
    <div class="row" style="margin-top:6px"><button data-ucod="${esc(r.email)}">${r.codice||r.attivato?'Nuovo codice':'Crea codice'}</button>${r.codice?`<button class="primary" data-uinvia="${esc(r.email)}">Invia</button>`:''}${r.email===window.FANTA.email?'':`<button class="danger" data-udel="${esc(r.email)}">${ui.udel===r.email?'Conferma':'Rimuovi'}</button>`}</div></div><div></div></div>`}).join('');
  return `<section class="card utenti"><h2>Chi può entrare</h2>
    <p class="sub">Solo questi indirizzi vedono la lega. Ognuno cambia solo la formazione della sua squadra; tu tutto. La prima volta, o se dimentica la password, serve un codice: premi «Crea codice» e poi «Invia».</p>
    ${ui.utentiErr?`<p class="sub">${esc(ui.utentiErr)}</p>`:''}${!ui.utenti?(ui.utentiErr?'':'<p class="sub">Carico l\'elenco…</p>'):righe}
    ${ui.messaggio?`<textarea readonly aria-label="Messaggio da inviare" style="margin-top:8px">${esc(ui.messaggio)}</textarea>`:''}
    ${ui.utenti&&senza.length?`<p class="sub" style="margin-top:8px">Squadre ancora senza e-mail: ${senza.join(', ')}.</p>`:''}
    <div class="row" style="margin-top:8px"><input id="nuovaEmail" class="grow" type="email" inputmode="email" autocapitalize="off" autocomplete="off" placeholder="nuova e-mail" value="${esc(ui.nuovaEmail||'')}" aria-label="Nuova e-mail"></div>
    <div class="row" style="margin-top:8px"><select id="nuovaSquadra" class="grow" aria-label="Squadra della nuova e-mail">${opz(ui.nuovaSquadra??null)}</select><button id="addUtente" class="primary">Aggiungi</button></div>
  </section>`;
}
async function creaCodice(mail){
  try{await window.FANTA.utenti.codice(mail);ui.messaggio='';toast('Codice creato: ora premi «Invia»')}catch(e){toast('Non riuscito, riprova')}
  await caricaUtenti();
}
async function inviaCodice(mail){
  const r=(ui.utenti||[]).find(x=>x.email===mail);if(!r||!r.codice)return;
  const testo='FantaNBA: apri '+location.origin+location.pathname+'#codice='+r.codice+' , scrivi la tua e-mail ('+mail+') e scegli la password. Codice: '+codiceLeggibile(r.codice);
  try{if(navigator.share){await navigator.share({text:testo});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(testo);toast('Messaggio copiato: incollalo su WhatsApp')}catch(e){ui.messaggio=testo;render()}
}
async function aggiungiUtente(){
  const mail=($('#nuovaEmail').value||'').trim().toLowerCase(),v=$('#nuovaSquadra').value;
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(mail)){toast('Scrivi un indirizzo e-mail valido');return}
  try{await window.FANTA.utenti.salva(mail,v===''?null:+v);ui.nuovaEmail='';ui.nuovaSquadra=null;toast('Aggiunto: '+mail);await caricaUtenti()}
  catch(e){toast('Non salvato, riprova')}
}
async function cambiaSquadraUtente(mail,v){
  try{await window.FANTA.utenti.salva(mail,v===''?null:+v);toast('Squadra aggiornata')}catch(e){toast('Non salvato, riprova')}
  await caricaUtenti();
}
async function rimuoviUtente(mail){
  if(ui.udel!==mail){ui.udel=mail;render();return}
  ui.udel=null;
  try{await window.FANTA.utenti.togli(mail);toast('Rimosso')}catch(e){toast('Non riuscito, riprova')}
  await caricaUtenti();
}
document.addEventListener('input',e=>{if(e.target.id==='nuovaEmail')ui.nuovaEmail=e.target.value});
document.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='nuovaSquadra')ui.nuovaSquadra=t.value===''?null:+t.value;
  else if(t.dataset.uteam!==undefined&&AUTH.isOwner)cambiaSquadraUtente(t.dataset.uteam,t.value);
});
function togglePreviewGuest(){
  if(!REAL_IS_OWNER)return; // solo il vero amministratore può provare questa vista, ed è sempre reversibile
  AUTH.isOwner=!AUTH.isOwner;
  anteprima=!AUTH.isOwner;
  applyReadOnlyUI();renderRole();render();
}
