// Daftar film bawaan (kurasi manual, tanpa TMDB). Format tiap baris: Judul|Tahun|Karakter|Genre,Genre|Sutradara
window.CINEMA_STATIC = {
"channing-tatum": `
Step Up|2006|Tyler Gage|Drama,Romance|Anne Fletcher
She's the Man|2006|Duke Orsino|Comedy,Romance|Andy Fickman
Dear John|2010|John Tyree|Drama,Romance|Lasse Hallström
The Vow|2012|Leo Collins|Drama,Romance|Michael Sucsy
21 Jump Street|2012|Greg Jenko|Action,Comedy,Crime|Phil Lord, Christopher Miller
Magic Mike|2012|Mike Lane|Drama,Comedy|Steven Soderbergh
White House Down|2013|John Cale|Action,Thriller|Roland Emmerich
Foxcatcher|2014|Mark Schultz|Drama,History|Bennett Miller
Jupiter Ascending|2015|Caine Wise|Science Fiction,Adventure|Lana Wachowski, Lilly Wachowski
Hail, Caesar!|2016|Burt Gurney|Comedy|Joel Coen, Ethan Coen
Logan Lucky|2017|Jimmy Logan|Crime,Comedy|Steven Soderbergh
The Lost City|2022|Alan Caprison|Action,Adventure,Comedy|Aaron Nee, Adam Nee
Dog|2022|Briggs|Comedy,Drama|Reid Carolin, Channing Tatum
`,
"leonardo-dicaprio": `
Romeo + Juliet|1996|Romeo Montague|Romance,Drama|Baz Luhrmann
Titanic|1997|Jack Dawson|Drama,Romance|James Cameron
Catch Me If You Can|2002|Frank Abagnale Jr.|Crime,Drama|Steven Spielberg
Gangs of New York|2002|Amsterdam Vallon|Drama,Crime|Martin Scorsese
The Aviator|2004|Howard Hughes|Drama,History|Martin Scorsese
Blood Diamond|2006|Danny Archer|Drama,Thriller,War|Edward Zwick
The Departed|2006|Billy Costigan|Crime,Thriller,Drama|Martin Scorsese
Revolutionary Road|2008|Frank Wheeler|Drama,Romance|Sam Mendes
Shutter Island|2010|Teddy Daniels|Mystery,Thriller|Martin Scorsese
Inception|2010|Dom Cobb|Action,Science Fiction,Adventure|Christopher Nolan
J. Edgar|2011|J. Edgar Hoover|Drama,History|Clint Eastwood
Django Unchained|2012|Calvin Candie|Western,Drama|Quentin Tarantino
The Great Gatsby|2013|Jay Gatsby|Drama,Romance|Baz Luhrmann
The Wolf of Wall Street|2013|Jordan Belfort|Crime,Comedy,Drama|Martin Scorsese
The Revenant|2015|Hugh Glass|Adventure,Drama,Western|Alejandro G. Iñárritu
Once Upon a Time in Hollywood|2019|Rick Dalton|Comedy,Drama|Quentin Tarantino
Don't Look Up|2021|Dr. Randall Mindy|Comedy,Science Fiction|Adam McKay
Killers of the Flower Moon|2023|Ernest Burkhart|Crime,Drama,Western|Martin Scorsese
`,
"brad-pitt": `
Thelma & Louise|1991|J.D.|Crime,Drama|Ridley Scott
A River Runs Through It|1992|Paul Maclean|Drama|Robert Redford
Interview with the Vampire|1994|Louis de Pointe du Lac|Horror,Fantasy,Drama|Neil Jordan
Legends of the Fall|1994|Tristan Ludlow|Drama,Romance,War|Edward Zwick
Se7en|1995|David Mills|Crime,Mystery,Thriller|David Fincher
Twelve Monkeys|1995|Jeffrey Goines|Science Fiction,Thriller,Mystery|Terry Gilliam
Fight Club|1999|Tyler Durden|Drama|David Fincher
Snatch|2000|Mickey O'Neil|Crime,Comedy|Guy Ritchie
Ocean's Eleven|2001|Rusty Ryan|Crime,Thriller,Comedy|Steven Soderbergh
Troy|2004|Achilles|Adventure,War,History|Wolfgang Petersen
Mr. & Mrs. Smith|2005|John Smith|Action,Comedy,Romance|Doug Liman
Babel|2006|Richard Jones|Drama|Alejandro G. Iñárritu
The Assassination of Jesse James by the Coward Robert Ford|2007|Jesse James|Drama,Western,Crime|Andrew Dominik
Burn After Reading|2008|Chad Feldheimer|Comedy,Crime|Joel Coen, Ethan Coen
The Curious Case of Benjamin Button|2008|Benjamin Button|Drama,Fantasy,Romance|David Fincher
Inglourious Basterds|2009|Lt. Aldo Raine|War,Drama,Adventure|Quentin Tarantino
Moneyball|2011|Billy Beane|Drama|Bennett Miller
The Tree of Life|2011|Mr. O'Brien|Drama,Fantasy|Terrence Malick
12 Years a Slave|2013|Samuel Bass|Drama,History|Steve McQueen
World War Z|2013|Gerry Lane|Action,Horror,Science Fiction|Marc Forster
Fury|2014|Don "Wardaddy" Collier|War,Action,Drama|David Ayer
The Big Short|2015|Ben Rickert|Comedy,Drama|Adam McKay
Once Upon a Time in Hollywood|2019|Cliff Booth|Comedy,Drama|Quentin Tarantino
Ad Astra|2019|Roy McBride|Science Fiction,Drama,Adventure|James Gray
Bullet Train|2022|Ladybug|Action,Comedy,Thriller|David Leitch
Babylon|2022|Jack Conrad|Drama,Comedy|Damien Chazelle
F1|2025|Sonny Hayes|Action,Drama|Joseph Kosinski
`,
"tom-cruise": `
Top Gun|1986|Pete "Maverick" Mitchell|Action,Drama|Tony Scott
Rain Man|1988|Charlie Babbitt|Drama|Barry Levinson
Born on the Fourth of July|1989|Ron Kovic|Drama,War,History|Oliver Stone
A Few Good Men|1992|Lt. Daniel Kaffee|Drama,Crime,Thriller|Rob Reiner
Interview with the Vampire|1994|Lestat de Lioncourt|Horror,Fantasy,Drama|Neil Jordan
Mission: Impossible|1996|Ethan Hunt|Action,Adventure,Thriller|Brian De Palma
Jerry Maguire|1996|Jerry Maguire|Comedy,Drama,Romance|Cameron Crowe
Eyes Wide Shut|1999|Dr. Bill Harford|Drama,Mystery,Thriller|Stanley Kubrick
Magnolia|1999|Frank T.J. Mackey|Drama|Paul Thomas Anderson
Minority Report|2002|John Anderton|Science Fiction,Action,Thriller|Steven Spielberg
The Last Samurai|2003|Nathan Algren|Action,Drama,War|Edward Zwick
Collateral|2004|Vincent|Crime,Drama,Thriller|Michael Mann
War of the Worlds|2005|Ray Ferrier|Science Fiction,Adventure,Thriller|Steven Spielberg
Edge of Tomorrow|2014|Maj. William Cage|Action,Science Fiction|Doug Liman
Mission: Impossible – Fallout|2018|Ethan Hunt|Action,Adventure,Thriller|Christopher McQuarrie
Top Gun: Maverick|2022|Pete "Maverick" Mitchell|Action,Drama|Joseph Kosinski
Mission: Impossible – Dead Reckoning Part One|2023|Ethan Hunt|Action,Adventure,Thriller|Christopher McQuarrie
`,
"robert-downey-jr": `
Chaplin|1992|Charlie Chaplin|Drama,History|Richard Attenborough
Natural Born Killers|1994|Wayne Gale|Crime,Thriller,Drama|Oliver Stone
Kiss Kiss Bang Bang|2005|Harry Lockhart|Crime,Comedy,Mystery|Shane Black
Zodiac|2007|Paul Avery|Crime,Mystery,Thriller|David Fincher
Iron Man|2008|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Jon Favreau
Tropic Thunder|2008|Kirk Lazarus|Comedy,Action|Ben Stiller
Sherlock Holmes|2009|Sherlock Holmes|Action,Adventure,Mystery|Guy Ritchie
Iron Man 2|2010|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Jon Favreau
The Avengers|2012|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Joss Whedon
Iron Man 3|2013|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Shane Black
The Judge|2014|Hank Palmer|Drama|David Dobkin
Avengers: Age of Ultron|2015|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Joss Whedon
Captain America: Civil War|2016|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Avengers: Infinity War|2018|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Avengers: Endgame|2019|Tony Stark / Iron Man|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Oppenheimer|2023|Lewis Strauss|Drama,History|Christopher Nolan
`,
"christian-bale": `
Empire of the Sun|1987|Jim Graham|Drama,War,History|Steven Spielberg
American Psycho|2000|Patrick Bateman|Crime,Drama,Horror|Mary Harron
The Machinist|2004|Trevor Reznik|Drama,Thriller|Brad Anderson
Batman Begins|2005|Bruce Wayne / Batman|Action,Crime,Drama|Christopher Nolan
The Prestige|2006|Alfred Borden|Drama,Mystery,Science Fiction|Christopher Nolan
3:10 to Yuma|2007|Dan Evans|Western,Action,Crime|James Mangold
The Dark Knight|2008|Bruce Wayne / Batman|Action,Crime,Drama|Christopher Nolan
The Fighter|2010|Dicky Eklund|Drama|David O. Russell
The Dark Knight Rises|2012|Bruce Wayne / Batman|Action,Crime,Drama|Christopher Nolan
American Hustle|2013|Irving Rosenfeld|Crime,Drama|David O. Russell
Out of the Furnace|2013|Russell Baze|Crime,Drama,Thriller|Scott Cooper
The Big Short|2015|Michael Burry|Comedy,Drama|Adam McKay
Vice|2018|Dick Cheney|Drama,History,Comedy|Adam McKay
Ford v Ferrari|2019|Ken Miles|Drama,Action,History|James Mangold
Thor: Love and Thunder|2022|Gorr the God Butcher|Action,Adventure,Fantasy|Taika Waititi
The Pale Blue Eye|2022|Augustus Landor|Mystery,Crime,Thriller|Scott Cooper
Amsterdam|2022|Burt Berendsen|Comedy,Drama,Mystery|David O. Russell
`,
"ryan-gosling": `
The Notebook|2004|Noah Calhoun|Romance,Drama|Nick Cassavetes
Half Nelson|2006|Dan Dunne|Drama|Ryan Fleck
Lars and the Real Girl|2007|Lars Lindstrom|Comedy,Drama,Romance|Craig Gillespie
Blue Valentine|2010|Dean Pereira|Drama,Romance|Derek Cianfrance
Crazy, Stupid, Love.|2011|Jacob Palmer|Comedy,Romance,Drama|Glenn Ficarra, John Requa
Drive|2011|Driver|Drama,Crime,Action|Nicolas Winding Refn
The Ides of March|2011|Stephen Meyers|Drama,Thriller|George Clooney
The Place Beyond the Pines|2012|Luke Glanton|Crime,Drama,Thriller|Derek Cianfrance
Gangster Squad|2013|Jerry Wooters|Crime,Drama,Action|Ruben Fleischer
Only God Forgives|2013|Julian|Crime,Drama,Thriller|Nicolas Winding Refn
The Big Short|2015|Jared Vennett|Comedy,Drama|Adam McKay
The Nice Guys|2016|Holland March|Action,Comedy,Crime|Shane Black
La La Land|2016|Sebastian Wilder|Drama,Romance,Comedy|Damien Chazelle
Blade Runner 2049|2017|Officer K|Science Fiction,Drama|Denis Villeneuve
First Man|2018|Neil Armstrong|Drama,History|Damien Chazelle
The Gray Man|2022|Court Gentry|Action,Thriller|Anthony Russo, Joe Russo
Barbie|2023|Ken|Comedy,Adventure,Fantasy|Greta Gerwig
The Fall Guy|2024|Colt Seavers|Action,Comedy|David Leitch
`,
"jake-gyllenhaal": `
October Sky|1999|Homer Hickam|Drama,Family|Joe Johnston
Donnie Darko|2001|Donnie Darko|Science Fiction,Drama,Mystery|Richard Kelly
The Day After Tomorrow|2004|Sam Hall|Action,Adventure,Science Fiction|Roland Emmerich
Brokeback Mountain|2005|Jack Twist|Drama,Romance|Ang Lee
Jarhead|2005|Anthony Swofford|War,Drama|Sam Mendes
Zodiac|2007|Robert Graysmith|Crime,Mystery,Thriller|David Fincher
Prince of Persia: The Sands of Time|2010|Dastan|Adventure,Action,Fantasy|Mike Newell
Source Code|2011|Capt. Colter Stevens|Science Fiction,Thriller,Action|Duncan Jones
End of Watch|2012|Brian Taylor|Crime,Drama,Thriller|David Ayer
Prisoners|2013|Det. Loki|Crime,Drama,Thriller|Denis Villeneuve
Enemy|2013|Adam Bell / Anthony Claire|Mystery,Thriller|Denis Villeneuve
Nightcrawler|2014|Louis Bloom|Crime,Drama,Thriller|Dan Gilroy
Southpaw|2015|Billy Hope|Drama,Action|Antoine Fuqua
Everest|2015|Scott Fischer|Adventure,Drama,Thriller|Baltasar Kormákur
Nocturnal Animals|2016|Tony Hastings / Edward Sheffield|Drama,Thriller|Tom Ford
Spider-Man: Far From Home|2019|Quentin Beck / Mysterio|Action,Adventure,Science Fiction|Jon Watts
The Guilty|2021|Joe Baylor|Crime,Thriller,Drama|Antoine Fuqua
Ambulance|2022|Danny Sharp|Action,Crime,Thriller|Michael Bay
`,
"matt-damon": `
Good Will Hunting|1997|Will Hunting|Drama|Gus Van Sant
Saving Private Ryan|1998|Pvt. James Ryan|War,Drama,History|Steven Spielberg
The Talented Mr. Ripley|1999|Tom Ripley|Drama,Crime,Thriller|Anthony Minghella
Ocean's Eleven|2001|Linus Caldwell|Crime,Thriller,Comedy|Steven Soderbergh
The Bourne Identity|2002|Jason Bourne|Action,Thriller,Adventure|Doug Liman
The Bourne Supremacy|2004|Jason Bourne|Action,Thriller,Adventure|Paul Greengrass
The Departed|2006|Colin Sullivan|Crime,Thriller,Drama|Martin Scorsese
The Bourne Ultimatum|2007|Jason Bourne|Action,Thriller,Adventure|Paul Greengrass
The Informant!|2009|Mark Whitacre|Comedy,Crime,Drama|Steven Soderbergh
Invictus|2009|François Pienaar|Drama,History|Clint Eastwood
True Grit|2010|La Boeuf|Western,Adventure,Drama|Joel Coen, Ethan Coen
Interstellar|2014|Dr. Mann|Adventure,Drama,Science Fiction|Christopher Nolan
The Martian|2015|Mark Watney|Science Fiction,Drama,Adventure|Ridley Scott
Ford v Ferrari|2019|Carroll Shelby|Drama,Action,History|James Mangold
Stillwater|2021|Bill Baker|Crime,Drama|Tom McCarthy
The Last Duel|2021|Jean de Carrouges|Drama,History|Ridley Scott
Oppenheimer|2023|Gen. Leslie Groves|Drama,History|Christopher Nolan
Air|2023|Sonny Vaccaro|Drama,History|Ben Affleck
`,
"keanu-reeves": `
Bill & Ted's Excellent Adventure|1989|Ted "Theodore" Logan|Comedy,Science Fiction,Fantasy|Stephen Herek
My Own Private Idaho|1991|Scott Favor|Drama|Gus Van Sant
Point Break|1991|Johnny Utah|Action,Crime,Thriller|Kathryn Bigelow
Bram Stoker's Dracula|1992|Jonathan Harker|Horror,Romance|Francis Ford Coppola
Much Ado About Nothing|1993|Don John|Comedy,Romance|Kenneth Branagh
Speed|1994|Jack Traven|Action,Adventure,Crime|Jan de Bont
The Devil's Advocate|1997|Kevin Lomax|Drama,Mystery,Thriller|Taylor Hackford
The Matrix|1999|Neo|Action,Science Fiction|Lana Wachowski, Lilly Wachowski
Something's Gotta Give|2003|Julian Mercer|Comedy,Romance|Nancy Meyers
The Matrix Reloaded|2003|Neo|Action,Science Fiction|Lana Wachowski, Lilly Wachowski
The Matrix Revolutions|2003|Neo|Action,Science Fiction|Lana Wachowski, Lilly Wachowski
Constantine|2005|John Constantine|Fantasy,Action,Horror|Francis Lawrence
A Scanner Darkly|2006|Bob Arctor|Science Fiction,Animation,Thriller|Richard Linklater
John Wick|2014|John Wick|Action,Thriller,Crime|Chad Stahelski
John Wick: Chapter 2|2017|John Wick|Action,Thriller,Crime|Chad Stahelski
John Wick: Chapter 3 – Parabellum|2019|John Wick|Action,Thriller,Crime|Chad Stahelski
Toy Story 4|2019|Duke Caboom (voice)|Animation,Comedy,Family|Josh Cooley
The Matrix Resurrections|2021|Neo / Thomas Anderson|Action,Science Fiction|Lana Wachowski
John Wick: Chapter 4|2023|John Wick|Action,Thriller,Crime|Chad Stahelski
`,
"denzel-washington": `
Glory|1989|Pvt. Trip|Drama,History,War|Edward Zwick
Malcolm X|1992|Malcolm X|Drama,History|Spike Lee
Philadelphia|1993|Joe Miller|Drama|Jonathan Demme
Crimson Tide|1995|Lt. Cdr. Ron Hunter|Action,Thriller,War|Tony Scott
The Hurricane|1999|Rubin "Hurricane" Carter|Drama,History|Norman Jewison
Remember the Titans|2000|Coach Herman Boone|Drama,Family|Boaz Yakin
Training Day|2001|Alonzo Harris|Crime,Drama,Thriller|Antoine Fuqua
Man on Fire|2004|John Creasy|Action,Crime,Drama,Thriller|Tony Scott
Inside Man|2006|Det. Keith Frazier|Crime,Thriller,Mystery|Spike Lee
American Gangster|2007|Frank Lucas|Crime,Drama|Ridley Scott
The Book of Eli|2010|Eli|Action,Adventure,Drama|Albert Hughes, Allen Hughes
Flight|2012|Whip Whitaker|Drama,Thriller|Robert Zemeckis
The Equalizer|2014|Robert McCall|Action,Crime,Thriller|Antoine Fuqua
Fences|2016|Troy Maxson|Drama|Denzel Washington
The Magnificent Seven|2016|Sam Chisolm|Western,Action,Adventure|Antoine Fuqua
Roman J. Israel, Esq.|2017|Roman J. Israel|Crime,Drama,Thriller|Dan Gilroy
The Tragedy of Macbeth|2021|Lord Macbeth|Drama|Joel Coen
Gladiator II|2024|Macrinus|Action,Adventure,Drama|Ridley Scott
`,
"tom-hanks": `
Big|1988|Josh Baskin|Comedy,Fantasy,Drama|Penny Marshall
A League of Their Own|1992|Jimmy Dugan|Comedy,Drama|Penny Marshall
Sleepless in Seattle|1993|Sam Baldwin|Comedy,Drama,Romance|Nora Ephron
Philadelphia|1993|Andrew Beckett|Drama|Jonathan Demme
Forrest Gump|1994|Forrest Gump|Comedy,Drama,Romance|Robert Zemeckis
Apollo 13|1995|Jim Lovell|Drama,Adventure,History|Ron Howard
Toy Story|1995|Woody (voice)|Animation,Comedy,Family|John Lasseter
Saving Private Ryan|1998|Capt. John Miller|War,Drama,History|Steven Spielberg
You've Got Mail|1998|Joe Fox|Comedy,Romance|Nora Ephron
The Green Mile|1999|Paul Edgecomb|Fantasy,Drama,Crime|Frank Darabont
Cast Away|2000|Chuck Noland|Adventure,Drama|Robert Zemeckis
Road to Perdition|2002|Michael Sullivan|Crime,Drama,Thriller|Sam Mendes
Catch Me If You Can|2002|Carl Hanratty|Crime,Drama|Steven Spielberg
The Terminal|2004|Viktor Navorski|Comedy,Drama,Romance|Steven Spielberg
The Da Vinci Code|2006|Robert Langdon|Mystery,Thriller|Ron Howard
Captain Phillips|2013|Capt. Richard Phillips|Crime,Drama,Thriller|Paul Greengrass
Saving Mr. Banks|2013|Walt Disney|Drama,History|John Lee Hancock
Bridge of Spies|2015|James Donovan|Drama,History,Thriller|Steven Spielberg
Sully|2016|Chesley "Sully" Sullenberger|Drama,History|Clint Eastwood
Elvis|2022|Colonel Tom Parker|Drama,History|Baz Luhrmann
A Man Called Otto|2022|Otto Anderson|Comedy,Drama|Marc Forster
`,
"johnny-depp": `
A Nightmare on Elm Street|1984|Glen Lantz|Horror|Wes Craven
Edward Scissorhands|1990|Edward Scissorhands|Fantasy,Drama,Romance|Tim Burton
What's Eating Gilbert Grape|1993|Gilbert Grape|Drama|Lasse Hallström
Ed Wood|1994|Ed Wood|Comedy,Drama,History|Tim Burton
Donnie Brasco|1997|Joe Pistone / Donnie Brasco|Crime,Drama,Thriller|Mike Newell
Fear and Loathing in Las Vegas|1998|Raoul Duke|Adventure,Comedy,Drama|Terry Gilliam
Sleepy Hollow|1999|Ichabod Crane|Fantasy,Horror,Mystery|Tim Burton
Chocolat|2000|Roux|Drama,Romance,Fantasy|Lasse Hallström
Pirates of the Caribbean: The Curse of the Black Pearl|2003|Capt. Jack Sparrow|Adventure,Fantasy,Action|Gore Verbinski
Finding Neverland|2004|J.M. Barrie|Drama,Family|Marc Forster
Charlie and the Chocolate Factory|2005|Willy Wonka|Adventure,Comedy,Family,Fantasy|Tim Burton
Pirates of the Caribbean: Dead Man's Chest|2006|Capt. Jack Sparrow|Adventure,Fantasy,Action|Gore Verbinski
Sweeney Todd: The Demon Barber of Fleet Street|2007|Sweeney Todd|Horror,Drama|Tim Burton
Public Enemies|2009|John Dillinger|Crime,Drama,History,Thriller|Michael Mann
Alice in Wonderland|2010|Mad Hatter|Fantasy,Adventure,Family|Tim Burton
Rango|2011|Rango (voice)|Animation,Comedy,Western,Adventure|Gore Verbinski
Pirates of the Caribbean: On Stranger Tides|2011|Capt. Jack Sparrow|Adventure,Fantasy,Action|Rob Marshall
Black Mass|2015|James "Whitey" Bulger|Crime,Drama,Thriller|Scott Cooper
`,
"joaquin-phoenix": `
Quills|2000|Abbé de Coulmier|Drama,Romance|Philip Kaufman
Gladiator|2000|Commodus|Action,Drama,Adventure|Ridley Scott
Signs|2002|Merrill Hess|Science Fiction,Thriller,Mystery|M. Night Shyamalan
Hotel Rwanda|2004|Jack Daglish|Drama,History,War|Terry George
The Village|2004|Lucius Hunt|Mystery,Drama,Thriller|M. Night Shyamalan
Walk the Line|2005|Johnny Cash|Drama,Romance,History|James Mangold
We Own the Night|2007|Bobby Green|Crime,Drama,Thriller|James Gray
Two Lovers|2008|Leonard Kraditor|Drama,Romance|James Gray
The Master|2012|Freddie Quell|Drama|Paul Thomas Anderson
Her|2013|Theodore Twombly|Romance,Science Fiction,Drama|Spike Jonze
Inherent Vice|2014|Larry "Doc" Sportello|Crime,Comedy,Drama,Mystery|Paul Thomas Anderson
You Were Never Really Here|2017|Joe|Crime,Drama,Thriller|Lynne Ramsay
Joker|2019|Arthur Fleck / Joker|Crime,Thriller,Drama|Todd Phillips
C'mon C'mon|2021|Johnny|Drama|Mike Mills
Beau Is Afraid|2023|Beau Wassermann|Comedy,Drama,Horror|Ari Aster
Napoleon|2023|Napoleon Bonaparte|Drama,History,War|Ridley Scott
Joker: Folie à Deux|2024|Arthur Fleck / Joker|Crime,Drama,Thriller|Todd Phillips
`,
"will-smith": `
Bad Boys|1995|Det. Mike Lowrey|Action,Comedy,Crime|Michael Bay
Independence Day|1996|Capt. Steven Hiller|Action,Adventure,Science Fiction|Roland Emmerich
Men in Black|1997|Agent J|Action,Comedy,Science Fiction,Adventure|Barry Sonnenfeld
Enemy of the State|1998|Robert Clayton Dean|Action,Crime,Thriller|Tony Scott
Ali|2001|Muhammad Ali|Drama,History|Michael Mann
I, Robot|2004|Det. Del Spooner|Action,Science Fiction,Mystery|Alex Proyas
Hitch|2005|Alex "Hitch" Hitchens|Comedy,Romance|Andy Tennant
The Pursuit of Happyness|2006|Chris Gardner|Drama|Gabriele Muccino
I Am Legend|2007|Robert Neville|Science Fiction,Drama,Horror,Action|Francis Lawrence
Hancock|2008|John Hancock|Action,Fantasy,Comedy|Peter Berg
Seven Pounds|2008|Ben Thomas|Drama|Gabriele Muccino
Men in Black 3|2012|Agent J|Action,Comedy,Science Fiction,Adventure|Barry Sonnenfeld
Concussion|2015|Dr. Bennet Omalu|Drama,History|Peter Landesman
Suicide Squad|2016|Floyd Lawton / Deadshot|Action,Adventure,Fantasy|David Ayer
Aladdin|2019|Genie|Adventure,Fantasy,Family,Romance|Guy Ritchie
Bad Boys for Life|2020|Det. Mike Lowrey|Action,Comedy,Crime|Adil El Arbi, Bilall Fallah
King Richard|2021|Richard Williams|Drama,History|Reinaldo Marcus Green
Bad Boys: Ride or Die|2024|Det. Mike Lowrey|Action,Comedy,Crime|Adil El Arbi, Bilall Fallah
`,
"scarlett-johansson": `
Ghost World|2001|Rebecca|Comedy,Drama|Terry Zwigoff
Lost in Translation|2003|Charlotte|Drama,Romance|Sofia Coppola
Girl with a Pearl Earring|2003|Griet|Drama,Romance|Peter Webber
Match Point|2005|Nola Rice|Drama,Thriller,Romance|Woody Allen
The Prestige|2006|Olivia Wenscombe|Drama,Mystery,Science Fiction|Christopher Nolan
Vicky Cristina Barcelona|2008|Cristina|Comedy,Drama,Romance|Woody Allen
Iron Man 2|2010|Natasha Romanoff / Black Widow|Action,Science Fiction,Adventure|Jon Favreau
The Avengers|2012|Natasha Romanoff / Black Widow|Action,Science Fiction,Adventure|Joss Whedon
Her|2013|Samantha (voice)|Romance,Science Fiction,Drama|Spike Jonze
Under the Skin|2013|The Female|Science Fiction,Horror,Drama|Jonathan Glazer
Captain America: The Winter Soldier|2014|Natasha Romanoff / Black Widow|Action,Adventure,Science Fiction|Anthony Russo, Joe Russo
Lucy|2014|Lucy|Science Fiction,Action|Luc Besson
The Jungle Book|2016|Kaa (voice)|Adventure,Drama,Family,Fantasy|Jon Favreau
Avengers: Endgame|2019|Natasha Romanoff / Black Widow|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Marriage Story|2019|Nicole Barber|Drama,Comedy|Noah Baumbach
Jojo Rabbit|2019|Rosie Betzler|Comedy,Drama,War|Taika Waititi
Black Widow|2021|Natasha Romanoff / Black Widow|Action,Adventure,Thriller|Cate Shortland
Asteroid City|2023|Midge Campbell|Comedy,Drama,Science Fiction|Wes Anderson
Fly Me to the Moon|2024|Kelly Jones|Comedy,Romance,Drama|Greg Berlanti
Jurassic World Rebirth|2025|Zora Bennett|Adventure,Action,Science Fiction|Gareth Edwards
`,
"anne-hathaway": `
The Princess Diaries|2001|Mia Thermopolis|Comedy,Family,Romance|Garry Marshall
The Devil Wears Prada|2006|Andy Sachs|Comedy,Drama|David Frankel
Becoming Jane|2007|Jane Austen|Drama,Romance|Julian Jarrold
Rachel Getting Married|2008|Kym|Drama|Jonathan Demme
Alice in Wonderland|2010|White Queen|Fantasy,Adventure,Family|Tim Burton
Love & Other Drugs|2010|Maggie Murdock|Comedy,Drama,Romance|Edward Zwick
One Day|2011|Emma Morley|Drama,Romance|Lone Scherfig
The Dark Knight Rises|2012|Selina Kyle|Action,Crime,Drama|Christopher Nolan
Les Misérables|2012|Fantine|Drama,Romance|Tom Hooper
Interstellar|2014|Dr. Amelia Brand|Adventure,Drama,Science Fiction|Christopher Nolan
The Intern|2015|Jules Ostin|Comedy,Drama|Nancy Meyers
Ocean's 8|2018|Daphne Kluger|Crime,Comedy,Thriller|Gary Ross
Armageddon Time|2022|Esther Graff|Drama|James Gray
The Idea of You|2024|Solène Marchand|Romance,Comedy,Drama|Michael Showalter
`,
"margot-robbie": `
About Time|2013|Charlotte|Romance,Fantasy,Comedy|Richard Curtis
The Wolf of Wall Street|2013|Naomi Lapaglia|Crime,Comedy,Drama|Martin Scorsese
Focus|2015|Jess Barrett|Comedy,Crime,Romance|Glenn Ficarra, John Requa
Suicide Squad|2016|Harley Quinn|Action,Adventure,Fantasy|David Ayer
The Legend of Tarzan|2016|Jane Porter|Adventure,Action,Drama|David Yates
I, Tonya|2017|Tonya Harding|Comedy,Drama,History|Craig Gillespie
Mary Queen of Scots|2018|Queen Elizabeth I|Drama,History|Josie Rourke
Bombshell|2019|Kayla Pospisil|Drama|Jay Roach
Once Upon a Time in Hollywood|2019|Sharon Tate|Comedy,Drama|Quentin Tarantino
Birds of Prey|2020|Harley Quinn|Action,Crime,Comedy|Cathy Yan
The Suicide Squad|2021|Harley Quinn|Action,Adventure,Comedy|James Gunn
Amsterdam|2022|Valerie Voze|Comedy,Drama,Mystery|David O. Russell
Babylon|2022|Nellie LaRoy|Drama,Comedy|Damien Chazelle
Barbie|2023|Barbie|Comedy,Adventure,Fantasy|Greta Gerwig
`,
"emma-stone": `
Superbad|2007|Jules|Comedy|Greg Mottola
Zombieland|2009|Wichita|Comedy,Horror,Adventure|Ruben Fleischer
Easy A|2010|Olive Penderghast|Comedy,Romance|Will Gluck
Crazy, Stupid, Love.|2011|Hannah Weaver|Comedy,Romance,Drama|Glenn Ficarra, John Requa
The Help|2011|Eugenia "Skeeter" Phelan|Drama|Tate Taylor
The Amazing Spider-Man|2012|Gwen Stacy|Action,Adventure,Science Fiction|Marc Webb
Birdman or (The Unexpected Virtue of Ignorance)|2014|Sam Thomson|Drama,Comedy|Alejandro G. Iñárritu
Magic in the Moonlight|2014|Sophie Baker|Comedy,Fantasy,Romance|Woody Allen
The Amazing Spider-Man 2|2014|Gwen Stacy|Action,Adventure,Science Fiction|Marc Webb
La La Land|2016|Mia Dolan|Drama,Romance,Comedy|Damien Chazelle
Battle of the Sexes|2017|Billie Jean King|Comedy,Drama,History|Jonathan Dayton, Valerie Faris
The Favourite|2018|Abigail Masham|Drama,History,Comedy|Yorgos Lanthimos
Cruella|2021|Estella / Cruella|Comedy,Crime|Craig Gillespie
Poor Things|2023|Bella Baxter|Science Fiction,Comedy,Romance|Yorgos Lanthimos
Kinds of Kindness|2024|Rita / Emily / Ruth|Comedy,Drama,Thriller|Yorgos Lanthimos
Bugonia|2025|Michelle Fuller|Science Fiction,Comedy,Thriller|Yorgos Lanthimos
`,
"meryl-streep": `
Kramer vs. Kramer|1979|Joanna Kramer|Drama|Robert Benton
The French Lieutenant's Woman|1981|Sarah / Anna|Drama,Romance|Karel Reisz
Sophie's Choice|1982|Sophie Zawistowska|Drama,Romance|Alan J. Pakula
Silkwood|1983|Karen Silkwood|Drama,History|Mike Nichols
Out of Africa|1985|Karen Blixen|Drama,Romance,History|Sydney Pollack
A Cry in the Dark|1988|Lindy Chamberlain|Drama,Crime|Fred Schepisi
The Bridges of Madison County|1995|Francesca Johnson|Drama,Romance|Clint Eastwood
Adaptation.|2002|Susan Orlean|Comedy,Drama|Spike Jonze
The Hours|2002|Clarissa Vaughan|Drama,Romance|Stephen Daldry
The Devil Wears Prada|2006|Miranda Priestly|Comedy,Drama|David Frankel
Doubt|2008|Sister Aloysius Beauvier|Drama,Mystery|John Patrick Shanley
Mamma Mia!|2008|Donna Sheridan|Comedy,Romance|Phyllida Lloyd
Julie & Julia|2009|Julia Child|Comedy,Drama,Romance|Nora Ephron
The Iron Lady|2011|Margaret Thatcher|Drama,History|Phyllida Lloyd
August: Osage County|2013|Violet Weston|Drama,Comedy|John Wells
Into the Woods|2014|The Witch|Fantasy,Adventure,Comedy,Drama|Rob Marshall
Florence Foster Jenkins|2016|Florence Foster Jenkins|Comedy,Drama,History|Stephen Frears
The Post|2017|Katharine Graham|Drama,History|Steven Spielberg
Little Women|2019|Aunt March|Drama,Romance|Greta Gerwig
Don't Look Up|2021|President Janie Orlean|Comedy,Science Fiction|Adam McKay
`,
"morgan-freeman": `
Driving Miss Daisy|1989|Hoke Colburn|Drama|Bruce Beresford
Glory|1989|Sgt. Maj. John Rawlins|Drama,History,War|Edward Zwick
Unforgiven|1992|Ned Logan|Western,Drama|Clint Eastwood
The Shawshank Redemption|1994|Ellis "Red" Redding|Drama,Crime|Frank Darabont
Se7en|1995|Det. William Somerset|Crime,Mystery,Thriller|David Fincher
Deep Impact|1998|President Tom Beck|Science Fiction,Drama,Thriller|Mimi Leder
Bruce Almighty|2003|God|Comedy,Fantasy|Tom Shadyac
Million Dollar Baby|2004|Eddie "Scrap-Iron" Dupris|Drama|Clint Eastwood
Batman Begins|2005|Lucius Fox|Action,Crime,Drama|Christopher Nolan
The Bucket List|2007|Carter Chambers|Comedy,Drama|Rob Reiner
The Dark Knight|2008|Lucius Fox|Action,Crime,Drama|Christopher Nolan
Invictus|2009|Nelson Mandela|Drama,History|Clint Eastwood
Red|2010|Joe Matheson|Action,Comedy,Crime|Robert Schwentke
The Dark Knight Rises|2012|Lucius Fox|Action,Crime,Drama|Christopher Nolan
Now You See Me|2013|Thaddeus Bradley|Crime,Thriller,Mystery|Louis Leterrier
Lucy|2014|Professor Norman|Science Fiction,Action|Luc Besson
`,
"al-pacino": `
The Godfather|1972|Michael Corleone|Drama,Crime|Francis Ford Coppola
Serpico|1973|Frank Serpico|Crime,Drama|Sidney Lumet
The Godfather Part II|1974|Michael Corleone|Drama,Crime|Francis Ford Coppola
Dog Day Afternoon|1975|Sonny Wortzik|Crime,Drama,Thriller|Sidney Lumet
Scarface|1983|Tony Montana|Crime,Drama|Brian De Palma
The Godfather Part III|1990|Michael Corleone|Drama,Crime|Francis Ford Coppola
Scent of a Woman|1992|Lt. Col. Frank Slade|Drama|Martin Brest
Glengarry Glen Ross|1992|Ricky Roma|Drama|James Foley
Carlito's Way|1993|Carlito Brigante|Crime,Drama,Thriller|Brian De Palma
Heat|1995|Lt. Vincent Hanna|Crime,Drama,Thriller|Michael Mann
Donnie Brasco|1997|Benjamin "Lefty" Ruggiero|Crime,Drama,Thriller|Mike Newell
The Devil's Advocate|1997|John Milton|Drama,Mystery,Thriller|Taylor Hackford
The Insider|1999|Lowell Bergman|Drama,Thriller|Michael Mann
Insomnia|2002|Will Dormer|Crime,Mystery,Thriller|Christopher Nolan
Once Upon a Time in Hollywood|2019|Marvin Schwarz|Comedy,Drama|Quentin Tarantino
The Irishman|2019|Jimmy Hoffa|Crime,Drama|Martin Scorsese
House of Gucci|2021|Aldo Gucci|Crime,Drama|Ridley Scott
`,
"robert-de-niro": `
Mean Streets|1973|Johnny Boy|Crime,Drama|Martin Scorsese
The Godfather Part II|1974|Vito Corleone|Drama,Crime|Francis Ford Coppola
Taxi Driver|1976|Travis Bickle|Crime,Drama|Martin Scorsese
The Deer Hunter|1978|Michael Vronsky|Drama,War|Michael Cimino
Raging Bull|1980|Jake LaMotta|Drama|Martin Scorsese
The King of Comedy|1982|Rupert Pupkin|Comedy,Drama|Martin Scorsese
Once Upon a Time in America|1984|David "Noodles" Aaronson|Crime,Drama|Sergio Leone
Goodfellas|1990|James "Jimmy" Conway|Crime,Drama|Martin Scorsese
Cape Fear|1991|Max Cady|Thriller,Crime|Martin Scorsese
A Bronx Tale|1993|Lorenzo Anello|Crime,Drama|Robert De Niro
Heat|1995|Neil McCauley|Crime,Drama,Thriller|Michael Mann
Casino|1995|Sam "Ace" Rothstein|Crime,Drama|Martin Scorsese
Jackie Brown|1997|Louis Gara|Crime,Thriller|Quentin Tarantino
Meet the Parents|2000|Jack Byrnes|Comedy|Jay Roach
Silver Linings Playbook|2012|Pat Solitano Sr.|Comedy,Drama,Romance|David O. Russell
The Intern|2015|Ben Whittaker|Comedy,Drama|Nancy Meyers
Joker|2019|Murray Franklin|Crime,Thriller,Drama|Todd Phillips
The Irishman|2019|Frank Sheeran|Crime,Drama|Martin Scorsese
Killers of the Flower Moon|2023|William Hale|Crime,Drama,Western|Martin Scorsese
`,
"anthony-hopkins": `
The Lion in Winter|1968|Richard the Lionheart|Drama,History|Anthony Harvey
The Elephant Man|1980|Dr. Frederick Treves|Drama|David Lynch
The Silence of the Lambs|1991|Dr. Hannibal Lecter|Crime,Drama,Thriller|Jonathan Demme
Howards End|1992|Henry Wilcox|Drama,Romance|James Ivory
Bram Stoker's Dracula|1992|Abraham Van Helsing|Horror,Romance|Francis Ford Coppola
The Remains of the Day|1993|James Stevens|Drama,Romance|James Ivory
Shadowlands|1993|C.S. Lewis|Drama,Romance|Richard Attenborough
Legends of the Fall|1994|Col. William Ludlow|Drama,Romance,War|Edward Zwick
Nixon|1995|Richard Nixon|Drama,History|Oliver Stone
Amistad|1997|John Quincy Adams|Drama,History|Steven Spielberg
The Mask of Zorro|1998|Don Diego de la Vega|Action,Adventure,Romance|Martin Campbell
Hannibal|2001|Dr. Hannibal Lecter|Crime,Horror,Thriller|Ridley Scott
Red Dragon|2002|Dr. Hannibal Lecter|Crime,Thriller,Mystery|Brett Ratner
The World's Fastest Indian|2005|Burt Munro|Drama,Adventure|Roger Donaldson
Thor|2011|Odin|Action,Adventure,Fantasy|Kenneth Branagh
Hitchcock|2012|Alfred Hitchcock|Drama,History|Sacha Gervasi
The Two Popes|2019|Pope Benedict XVI|Drama,History|Fernando Meirelles
The Father|2020|Anthony|Drama|Florian Zeller
`,
"cillian-murphy": `
28 Days Later|2002|Jim|Horror,Science Fiction,Thriller|Danny Boyle
Breakfast on Pluto|2005|Patrick "Kitten" Braden|Comedy,Drama|Neil Jordan
Batman Begins|2005|Dr. Jonathan Crane / Scarecrow|Action,Crime,Drama|Christopher Nolan
Red Eye|2005|Jackson Rippner|Thriller,Mystery|Wes Craven
The Wind That Shakes the Barley|2006|Damien O'Donovan|Drama,History,War|Ken Loach
Sunshine|2007|Robert Capa|Science Fiction,Thriller,Adventure|Danny Boyle
Inception|2010|Robert Fischer Jr.|Action,Science Fiction,Adventure|Christopher Nolan
In Time|2011|Raymond Leon|Science Fiction,Action,Thriller|Andrew Niccol
Transcendence|2014|Agent Buchanan|Science Fiction,Thriller|Wally Pfister
In the Heart of the Sea|2015|Matthew Joy|Adventure,Drama,Action,History|Ron Howard
Anthropoid|2016|Jozef Gabčík|War,Drama,History,Thriller|Sean Ellis
Dunkirk|2017|Shivering Soldier|War,Drama,History,Thriller|Christopher Nolan
A Quiet Place Part II|2020|Emmett|Horror,Science Fiction,Thriller|John Krasinski
Oppenheimer|2023|J. Robert Oppenheimer|Drama,History|Christopher Nolan
Small Things Like These|2024|Bill Furlong|Drama|Tim Mielants
`,
"michael-fassbender": `
300|2006|Stelios|Action,War,Fantasy|Zack Snyder
Hunger|2008|Bobby Sands|Drama,History|Steve McQueen
Inglourious Basterds|2009|Lt. Archie Hicox|War,Drama,Adventure|Quentin Tarantino
Fish Tank|2009|Connor|Drama|Andrea Arnold
X-Men: First Class|2011|Erik Lehnsherr / Magneto|Action,Science Fiction,Adventure|Matthew Vaughn
Jane Eyre|2011|Edward Rochester|Drama,Romance|Cary Joji Fukunaga
A Dangerous Method|2011|Carl Jung|Drama,History,Thriller|David Cronenberg
Shame|2011|Brandon Sullivan|Drama|Steve McQueen
Prometheus|2012|David|Science Fiction,Adventure,Mystery|Ridley Scott
12 Years a Slave|2013|Edwin Epps|Drama,History|Steve McQueen
The Counselor|2013|Westray|Crime,Drama,Thriller|Ridley Scott
X-Men: Days of Future Past|2014|Erik Lehnsherr / Magneto|Action,Science Fiction,Adventure|Bryan Singer
Macbeth|2015|Macbeth|Drama,War,History|Justin Kurzel
Steve Jobs|2015|Steve Jobs|Drama|Danny Boyle
The Light Between Oceans|2016|Tom Sherbourne|Drama,Romance|Derek Cianfrance
Alien: Covenant|2017|Walter / David|Science Fiction,Horror,Thriller|Ridley Scott
The Killer|2023|The Killer|Crime,Thriller|David Fincher
`,
"benedict-cumberbatch": `
Atonement|2007|Paul Marshall|Drama,Romance,War|Joe Wright
The Other Boleyn Girl|2008|William Carey|Drama,History,Romance|Justin Chadwick
Tinker Tailor Soldier Spy|2011|Peter Guillam|Drama,Mystery,Thriller|Tomas Alfredson
War Horse|2011|Major Jamie Stewart|Drama,War,Adventure|Steven Spielberg
Star Trek Into Darkness|2013|Khan Noonien Singh|Action,Adventure,Science Fiction|J.J. Abrams
The Fifth Estate|2013|Julian Assange|Drama,Thriller|Bill Condon
12 Years a Slave|2013|William Ford|Drama,History|Steve McQueen
The Hobbit: The Desolation of Smaug|2013|Smaug / The Necromancer|Adventure,Fantasy|Peter Jackson
The Imitation Game|2014|Alan Turing|Drama,History,Thriller|Morten Tyldum
Black Mass|2015|William Bulger|Crime,Drama,Thriller|Scott Cooper
Doctor Strange|2016|Dr. Stephen Strange|Action,Adventure,Fantasy|Scott Derrickson
The Current War|2017|Thomas Edison|Drama,History|Alfonso Gomez-Rejon
Avengers: Infinity War|2018|Dr. Stephen Strange|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
The Grinch|2018|The Grinch (voice)|Animation,Family,Comedy|Yarrow Cheney, Scott Mosier
1917|2019|Colonel Mackenzie|War,Drama|Sam Mendes
The Courier|2020|Greville Wynne|Thriller,Drama,History|Dominic Cooke
The Power of the Dog|2021|Phil Burbank|Drama,Western|Jane Campion
The Electrical Life of Louis Wain|2021|Louis Wain|Drama,Comedy|Will Sharpe
Doctor Strange in the Multiverse of Madness|2022|Dr. Stephen Strange|Action,Adventure,Fantasy|Sam Raimi
`,
"chris-evans": `
Not Another Teen Movie|2001|Jake Wyler|Comedy|Joel Gallen
Fantastic Four|2005|Johnny Storm|Action,Adventure,Science Fiction|Tim Story
Sunshine|2007|Mace|Science Fiction,Thriller,Adventure|Danny Boyle
Scott Pilgrim vs. the World|2010|Lucas Lee|Action,Comedy,Fantasy|Edgar Wright
Captain America: The First Avenger|2011|Steve Rogers / Captain America|Action,Adventure,Science Fiction|Joe Johnston
The Avengers|2012|Steve Rogers / Captain America|Action,Science Fiction,Adventure|Joss Whedon
Snowpiercer|2013|Curtis Everett|Science Fiction,Action,Drama|Bong Joon-ho
Captain America: The Winter Soldier|2014|Steve Rogers / Captain America|Action,Adventure,Science Fiction|Anthony Russo, Joe Russo
Before We Go|2014|Nick Vaughan|Drama,Romance|Chris Evans
Avengers: Age of Ultron|2015|Steve Rogers / Captain America|Action,Science Fiction,Adventure|Joss Whedon
Captain America: Civil War|2016|Steve Rogers / Captain America|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Gifted|2017|Frank Adler|Drama|Marc Webb
Avengers: Infinity War|2018|Steve Rogers / Captain America|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Avengers: Endgame|2019|Steve Rogers / Captain America|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Knives Out|2019|Ransom Drysdale|Comedy,Crime,Mystery|Rian Johnson
The Gray Man|2022|Lloyd Hansen|Action,Thriller|Anthony Russo, Joe Russo
Lightyear|2022|Buzz Lightyear (voice)|Animation,Adventure,Science Fiction,Family|Angus MacLane
Deadpool & Wolverine|2024|Johnny Storm / Human Torch|Action,Comedy,Science Fiction|Shawn Levy
`,
"chris-hemsworth": `
Star Trek|2009|George Kirk|Science Fiction,Action,Adventure|J.J. Abrams
Thor|2011|Thor|Action,Adventure,Fantasy|Kenneth Branagh
The Cabin in the Woods|2012|Curt Vaughan|Horror,Mystery,Comedy|Drew Goddard
The Avengers|2012|Thor|Action,Science Fiction,Adventure|Joss Whedon
Snow White and the Huntsman|2012|The Huntsman|Adventure,Fantasy,Action|Rupert Sanders
Thor: The Dark World|2013|Thor|Action,Adventure,Fantasy|Alan Taylor
Rush|2013|James Hunt|Drama,History,Action|Ron Howard
Blackhat|2015|Nicholas Hathaway|Crime,Thriller,Action|Michael Mann
Avengers: Age of Ultron|2015|Thor|Action,Science Fiction,Adventure|Joss Whedon
In the Heart of the Sea|2015|Owen Chase|Adventure,Drama,Action,History|Ron Howard
Thor: Ragnarok|2017|Thor|Action,Adventure,Fantasy|Taika Waititi
Avengers: Infinity War|2018|Thor|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Bad Times at the El Royale|2018|Billy Lee|Crime,Mystery,Thriller|Drew Goddard
12 Strong|2018|Capt. Mitch Nelson|War,Action,Drama|Nicolai Fuglsig
Avengers: Endgame|2019|Thor|Action,Science Fiction,Adventure|Anthony Russo, Joe Russo
Men in Black: International|2019|Agent H|Action,Comedy,Science Fiction|F. Gary Gray
Extraction|2020|Tyler Rake|Action,Thriller|Sam Hargrave
Thor: Love and Thunder|2022|Thor|Action,Adventure,Fantasy|Taika Waititi
Furiosa: A Mad Max Saga|2024|Dementus|Action,Adventure,Science Fiction|George Miller
Transformers One|2024|Orion Pax / Optimus Prime (voice)|Animation,Action,Science Fiction|Josh Cooley
`,
"timothee-chalamet": `
Interstellar|2014|Tom Cooper|Adventure,Drama,Science Fiction|Christopher Nolan
Lady Bird|2017|Kyle Scheible|Comedy,Drama|Greta Gerwig
Call Me by Your Name|2017|Elio Perlman|Drama,Romance|Luca Guadagnino
Hostiles|2017|Philippe Lejeune|Western,Drama,War|Scott Cooper
Beautiful Boy|2018|Nic Sheff|Drama|Felix Van Groeningen
A Rainy Day in New York|2019|Gatsby Welles|Comedy,Romance,Drama|Woody Allen
Little Women|2019|Theodore "Laurie" Laurence|Drama,Romance|Greta Gerwig
The King|2019|Henry V|Drama,History,War|David Michôd
The French Dispatch|2021|Zeffirelli B.|Comedy,Drama,Romance|Wes Anderson
Dune|2021|Paul Atreides|Science Fiction,Adventure|Denis Villeneuve
Don't Look Up|2021|Yule|Comedy,Science Fiction|Adam McKay
Bones and All|2022|Lee|Drama,Horror,Romance|Luca Guadagnino
Wonka|2023|Willy Wonka|Comedy,Family,Fantasy|Paul King
Dune: Part Two|2024|Paul Atreides|Science Fiction,Adventure|Denis Villeneuve
A Complete Unknown|2024|Bob Dylan|Drama,History|James Mangold
Marty Supreme|2025|Marty Mauser|Comedy,Drama|Josh Safdie
`
};
