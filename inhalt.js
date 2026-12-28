// Lerninhalte Klasse 6. Bei C steht die richtige Antwort immer zuerst, die App mischt.
const C = (q, o, h, e, x) => ({ k: 'c', q, o, a: o[0], h, e, ...x });
const M = (q, r, w, h, e) => ({ k: 'm', q, o: [...r, ...w], a: r, h, e });
const T = (q, a, h, e) => ({ k: 't', q, a, h, e });
const O = (q, a, h, e) => ({ k: 'o', q, o: a, a, h, e });
const W = (q, e, h) => ({ k: 'w', q, e, h });

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const P = a => a[R(0, a.length - 1)];
const ggt = (a, b) => (b ? ggt(b, a % b) : a);
const kurz = (z, n) => { const g = ggt(z, n); return n / g === 1 ? String(z / g) : z / g + '/' + n / g; };
const de = n => String(Math.round(n * 1000) / 1000).replace('.', ',');

const FAECHER = [
{ id: 'gewi', name: 'GeWi', lang: 'Gesellschaftswissenschaften', farbe: 'gelb', pakete: [
{ id: 'g1', t: 'Europa: Lage, Grenzen, Einteilung', test: 1, lern: [
  'Europa ist nach Australien der zweitkleinste Kontinent. Mit Asien hängt es zusammen, beide zusammen nennt man Eurasien.',
  'Grenzen: im Norden das Nordpolarmeer, im Westen der Atlantik, im Süden das Mittelmeer. Im Osten trennen das Uralgebirge und der Fluss Ural Europa von Asien.',
  'Man teilt Europa in Nordeuropa, Westeuropa, Mitteleuropa, Osteuropa, Südosteuropa und Südeuropa ein. Deutschland liegt in Mitteleuropa.',
  'Russland und die Türkei liegen auf zwei Kontinenten: ein Teil in Europa, ein Teil in Asien.'], auf: [
  C('Welches Gebirge bildet die Grenze zwischen Europa und Asien?', ['Ural', 'Alpen', 'Pyrenäen', 'Karpaten'], 'Es liegt weit im Osten, mitten in Russland.', 'Das Uralgebirge und der Fluss Ural gelten als Ostgrenze Europas.'),
  C('Welches Meer begrenzt Europa im Süden?', ['Mittelmeer', 'Nordsee', 'Ostsee', 'Nordpolarmeer'], 'Italien, Spanien und Griechenland liegen daran.', 'Südlich von Europa liegt das Mittelmeer, dahinter beginnt Afrika.'),
  C('Welcher Ozean liegt westlich von Europa?', ['Atlantischer Ozean', 'Pazifischer Ozean', 'Indischer Ozean'], 'Auf der anderen Seite liegt Amerika.', 'Im Westen grenzt Europa an den Atlantik.'),
  T('Wie heißt das Meer nördlich von Europa?', ['Nordpolarmeer', 'Arktischer Ozean', 'Arktisches Meer', 'Nordpolarmeer (Arktischer Ozean)'], 'Der Name enthält eine Himmelsrichtung und den Pol.', 'Es heißt Nordpolarmeer oder Arktischer Ozean.'),
  T('Europa und Asien bilden zusammen eine große Landmasse. Wie heißt sie?', ['Eurasien'], 'Setze die beiden Namen zusammen.', 'Europa + Asien = Eurasien.'),
  M('Welche Länder liegen in Nordeuropa?', ['Schweden', 'Norwegen', 'Finnland'], ['Portugal', 'Österreich', 'Griechenland'], 'Dort ist es im Winter lange dunkel und kalt. Es sind drei.', 'Schweden, Norwegen und Finnland liegen in Nordeuropa.'),
  M('Welche Länder liegen in Südeuropa?', ['Spanien', 'Italien', 'Portugal'], ['Dänemark', 'Polen', 'Irland'], 'Denk an warme Urlaubsländer. Es sind drei.', 'Spanien, Italien und Portugal gehören zu Südeuropa.'),
  C('In welchem Teil Europas liegt Deutschland?', ['Mitteleuropa', 'Nordeuropa', 'Südosteuropa', 'Osteuropa'], 'Deutschland liegt ziemlich im Zentrum.', 'Deutschland gehört zu Mitteleuropa, genau wie Österreich, Polen oder die Schweiz.'),
  C('Zu welchem Teil Europas gehören Frankreich und die Niederlande?', ['Westeuropa', 'Osteuropa', 'Nordeuropa', 'Südosteuropa'], 'Schau von Deutschland aus nach links auf der Karte.', 'Frankreich, Belgien, die Niederlande, Irland und Großbritannien zählen zu Westeuropa.'),
  C('Zu welchem Teil Europas gehört Bulgarien?', ['Südosteuropa', 'Westeuropa', 'Nordeuropa', 'Mitteleuropa'], 'Es liegt am Schwarzen Meer.', 'Bulgarien und Rumänien liegen in Südosteuropa.'),
  M('Welche zwei Länder liegen auf zwei Kontinenten?', ['Russland', 'Türkei'], ['Frankreich', 'Polen', 'Schweden'], 'Eines ist riesig, durch das andere fließt der Bosporus.', 'Russland und die Türkei haben Gebiete in Europa und in Asien.'),
  O('Ordne vom Westen nach Osten.', ['Portugal', 'Frankreich', 'Deutschland', 'Polen', 'Ukraine'], 'Fang am Atlantik an.', 'Von West nach Ost: Portugal, Frankreich, Deutschland, Polen, Ukraine.'),
  C('Welcher Kontinent ist kleiner als Europa?', ['Australien', 'Afrika', 'Asien', 'Südamerika'], 'Dort leben Kängurus.', 'Nur Australien ist kleiner als Europa.'),
  W('Beschreibe die Grenzen Europas in allen vier Himmelsrichtungen.', 'Im Norden liegt das Nordpolarmeer, im Westen der Atlantik und im Süden das Mittelmeer. Im Osten bilden das Uralgebirge und der Fluss Ural die Grenze zu Asien.', 'Geh der Reihe nach: Norden, Osten, Süden, Westen.')] },

{ id: 'g2', t: 'Länder und Hauptstädte', test: 1, lern: [
  'Lerne Hauptstädte in kleinen Gruppen: erst die Nachbarn von Deutschland, dann den Norden, dann den Süden.',
  'Nachbarn: Dänemark – Kopenhagen, Polen – Warschau, Tschechien – Prag, Österreich – Wien, Schweiz – Bern, Frankreich – Paris, Luxemburg – Luxemburg, Belgien – Brüssel, Niederlande – Amsterdam.',
  'Norden: Norwegen – Oslo, Schweden – Stockholm, Finnland – Helsinki. Süden: Spanien – Madrid, Portugal – Lissabon, Italien – Rom, Griechenland – Athen.',
  'Weitere: Großbritannien – London, Irland – Dublin, Ungarn – Budapest, Rumänien – Bukarest, Bulgarien – Sofia, Ukraine – Kiew, Kroatien – Zagreb.'], auf: [
  T('Hauptstadt von Polen?', ['Warschau'], 'Sie beginnt mit W.', 'Polen – Warschau.'),
  T('Hauptstadt von Österreich?', ['Wien'], 'Berühmt für das Schnitzel.', 'Österreich – Wien.'),
  C('Hauptstadt der Schweiz?', ['Bern', 'Zürich', 'Genf', 'Basel'], 'Es ist nicht die größte Stadt. Im Wappen ist ein Bär.', 'Der Regierungssitz der Schweiz ist Bern, auch wenn Zürich größer ist.'),
  T('Hauptstadt von Tschechien?', ['Prag'], 'Sie liegt an der Moldau und hat vier Buchstaben.', 'Tschechien – Prag.'),
  C('Hauptstadt von Rumänien?', ['Bukarest', 'Budapest', 'Belgrad', 'Sofia'], 'Achtung, zwei Städte klingen fast gleich. Rumänien hat das k.', 'Rumänien – Bukarest. Budapest gehört zu Ungarn.'),
  C('Hauptstadt von Ungarn?', ['Budapest', 'Bukarest', 'Wien', 'Zagreb'], 'Sie besteht aus Buda und Pest.', 'Ungarn – Budapest.'),
  T('Hauptstadt von Norwegen?', ['Oslo'], 'Vier Buchstaben, zweimal o.', 'Norwegen – Oslo.'),
  C('Hauptstadt von Finnland?', ['Helsinki', 'Stockholm', 'Oslo', 'Kopenhagen'], 'Sie beginnt mit H.', 'Finnland – Helsinki.'),
  T('Hauptstadt von Portugal?', ['Lissabon'], 'Sie liegt am Atlantik und beginnt mit L.', 'Portugal – Lissabon.'),
  T('Hauptstadt von Griechenland?', ['Athen'], 'Benannt nach der Göttin Athene.', 'Griechenland – Athen.'),
  C('Zu welchem Land gehört Kopenhagen?', ['Dänemark', 'Schweden', 'Norwegen', 'Niederlande'], 'Das Land grenzt im Norden an Deutschland.', 'Kopenhagen ist die Hauptstadt von Dänemark.'),
  C('Zu welchem Land gehört Sofia?', ['Bulgarien', 'Rumänien', 'Kroatien', 'Ungarn'], 'Es liegt am Schwarzen Meer, südlich von Rumänien.', 'Sofia ist die Hauptstadt von Bulgarien.'),
  M('Welche Länder grenzen an Deutschland?', ['Polen', 'Belgien', 'Dänemark', 'Luxemburg'], ['Italien', 'Ungarn', 'Schweden'], 'Es sind vier in dieser Liste.', 'Deutschland hat neun Nachbarn, darunter Polen, Belgien, Dänemark und Luxemburg.'),
  T('Hauptstadt von Belgien?', ['Brüssel', 'Bruessel'], 'Dort arbeiten auch viele EU-Einrichtungen.', 'Belgien – Brüssel.'),
  T('Hauptstadt von Irland?', ['Dublin'], 'Sie beginnt mit D.', 'Irland – Dublin.'),
  W('Schreibe alle neun Nachbarländer von Deutschland mit Hauptstadt auf.', 'Dänemark – Kopenhagen, Polen – Warschau, Tschechien – Prag, Österreich – Wien, Schweiz – Bern, Frankreich – Paris, Luxemburg – Luxemburg, Belgien – Brüssel, Niederlande – Amsterdam.', 'Geh im Uhrzeigersinn um Deutschland, im Norden geht es los.')] },

{ id: 'g3', t: 'Flüsse und Gebirge', test: 1, lern: [
  'Die Wolga ist der längste Fluss Europas und mündet ins Kaspische Meer. Der zweitlängste ist die Donau, sie mündet ins Schwarze Meer.',
  'Der Rhein und die Elbe fließen in die Nordsee, die Oder in die Ostsee.',
  'Flüsse in Hauptstädten: Paris – Seine, London – Themse, Rom – Tiber, Wien und Budapest – Donau.',
  'Gebirge: Alpen (höchster Berg: Mont Blanc), Pyrenäen zwischen Spanien und Frankreich, Karpaten in Osteuropa, Apennin in Italien, Skandinavisches Gebirge in Norwegen und Schweden, Ural in Russland.'], auf: [
  C('Welcher Fluss ist der längste in Europa?', ['Wolga', 'Donau', 'Rhein', 'Elbe'], 'Er fließt durch Russland.', 'Die Wolga ist mit rund 3.500 km am längsten, danach kommt die Donau.'),
  C('In welches Meer mündet die Donau?', ['Schwarzes Meer', 'Nordsee', 'Mittelmeer', 'Ostsee'], 'Sie fließt nach Osten bis Rumänien.', 'Die Donau entspringt im Schwarzwald und mündet ins Schwarze Meer.'),
  C('In welches Meer mündet der Rhein?', ['Nordsee', 'Ostsee', 'Mittelmeer', 'Schwarzes Meer'], 'Die Mündung liegt in den Niederlanden.', 'Der Rhein mündet in den Niederlanden in die Nordsee.'),
  C('Welcher Fluss mündet in die Ostsee?', ['Oder', 'Elbe', 'Rhein', 'Seine'], 'Er bildet einen Teil der Grenze zu Polen.', 'Die Oder fließt in die Ostsee.'),
  T('Welcher Fluss fließt durch Paris?', ['Seine', 'die Seine'], 'Er klingt wie ein kleines Wort: „mein, dein, …“', 'Durch Paris fließt die Seine.'),
  T('Welcher Fluss fließt durch London?', ['Themse', 'die Themse', 'Thames'], 'Auf Englisch heißt er Thames.', 'Durch London fließt die Themse.'),
  C('Welcher Fluss fließt durch Rom?', ['Tiber', 'Po', 'Donau', 'Loire'], 'Klingt fast wie ein großes Raubtier.', 'Rom liegt am Tiber.'),
  M('Welche Hauptstädte liegen an der Donau?', ['Wien', 'Budapest'], ['Paris', 'Madrid', 'Warschau'], 'Es sind zwei, in Österreich und Ungarn.', 'Wien, Budapest, Bratislava und Belgrad liegen an der Donau.'),
  C('Wie heißt der höchste Berg der Alpen?', ['Mont Blanc', 'Zugspitze', 'Matterhorn', 'Großglockner'], 'Der Name bedeutet „weißer Berg“.', 'Der Mont Blanc ist rund 4.800 m hoch. Die Zugspitze ist nur der höchste Berg Deutschlands.'),
  T('Welches Gebirge liegt zwischen Spanien und Frankreich?', ['Pyrenäen', 'die Pyrenäen', 'Pyrenaeen'], 'Es beginnt mit Py.', 'Die Pyrenäen trennen Spanien und Frankreich.'),
  C('Welches Gebirge zieht sich durch Italien?', ['Apennin', 'Karpaten', 'Ural', 'Pyrenäen'], 'Es ist wie das Rückgrat des Stiefels.', 'Der Apennin verläuft längs durch Italien.'),
  C('In welchem Land liegt ein großer Teil der Karpaten?', ['Rumänien', 'Spanien', 'Norwegen', 'Irland'], 'Dort soll Graf Dracula gewohnt haben.', 'Ein großer Teil der Karpaten liegt in Rumänien.'),
  M('Durch welche Länder ziehen sich die Alpen?', ['Schweiz', 'Österreich', 'Italien', 'Frankreich'], ['Dänemark', 'Polen', 'Portugal'], 'Es sind vier in dieser Liste.', 'Die Alpen liegen unter anderem in Frankreich, Italien, der Schweiz, Österreich und Deutschland.'),
  W('Nenne drei europäische Flüsse und das Meer, in das sie münden.', 'Zum Beispiel: Donau – Schwarzes Meer, Rhein – Nordsee, Elbe – Nordsee, Oder – Ostsee, Wolga – Kaspisches Meer.', 'Denk an Donau, Rhein und Oder.')] },

{ id: 'g4', t: 'EU: Merkmale und Beitritt', test: 1, lern: [
  'Die Europäische Union (EU) ist ein Zusammenschluss von 27 europäischen Staaten. Sie arbeiten bei Politik, Wirtschaft und Sicherheit zusammen.',
  'Merkmale: gemeinsame Flagge mit 12 goldenen Sternen auf Blau, gemeinsamer Markt, gemeinsame Gesetze, gewähltes Parlament. Viele Länder zahlen mit dem Euro, aber nicht alle.',
  'Europa und EU sind nicht dasselbe: Die Schweiz und Norwegen liegen in Europa, sind aber nicht in der EU. Großbritannien ist 2020 ausgetreten.',
  'Wer beitreten will, muss in Europa liegen, eine Demokratie sein, Menschenrechte achten, eine funktionierende Wirtschaft haben und die EU-Regeln übernehmen. Alle Mitglieder müssen zustimmen.'], auf: [
  C('Wie viele Staaten gehören zur EU?', ['27', '12', '19', '50'], 'Es sind mehr als 20 und weniger als 30.', 'Seit dem Austritt Großbritanniens 2020 sind es 27.'),
  C('Wie viele Sterne hat die Flagge der EU?', ['12', '27', '6', '15'], 'So viele Monate hat ein Jahr.', 'Es sind immer 12 Sterne. Sie stehen für Einheit und nicht für die Zahl der Länder.'),
  C('Welches Land ist 2020 aus der EU ausgetreten?', ['Großbritannien', 'Schweiz', 'Polen', 'Norwegen'], 'Der Austritt hieß „Brexit“.', 'Großbritannien verließ die EU am 31. Januar 2020.'),
  M('Welche Länder liegen in Europa, sind aber NICHT in der EU?', ['Schweiz', 'Norwegen'], ['Spanien', 'Österreich', 'Schweden'], 'Es sind zwei.', 'Die Schweiz und Norwegen sind keine EU-Mitglieder.'),
  T('Wie heißt die gemeinsame Währung vieler EU-Länder?', ['Euro', 'der Euro'], 'Du bezahlst damit dein Eis.', 'Der Euro.'),
  C('Stimmt das? „Alle EU-Länder zahlen mit dem Euro.“', ['Nein, zum Beispiel Schweden und Polen nicht', 'Ja, alle', 'Nein, nur Deutschland hat den Euro'], 'Denk an Schweden: Dort gibt es Kronen.', 'Einige EU-Länder haben ihre eigene Währung behalten, etwa Schweden, Dänemark und Polen.'),
  M('Welche Bedingungen muss ein Land für den Beitritt erfüllen?', ['Es ist eine Demokratie', 'Es achtet die Menschenrechte', 'Die Wirtschaft funktioniert', 'Es übernimmt die EU-Regeln'], ['Es hat einen König', 'Es liegt am Meer', 'Alle sprechen Englisch'], 'Vier Antworten passen.', 'Demokratie, Menschenrechte, stabile Wirtschaft und die Übernahme der EU-Regeln sind Pflicht.'),
  C('Wer muss zustimmen, wenn ein neues Land aufgenommen wird?', ['Alle EU-Mitgliedsstaaten', 'Nur Deutschland und Frankreich', 'Nur das neue Land', 'Die Hälfte der Mitglieder'], 'Es darf niemand dagegen sein.', 'Ein Beitritt geht nur einstimmig, also wenn alle Mitglieder Ja sagen.'),
  C('Was bedeutet „Demokratie“?', ['Das Volk wählt, wer regiert', 'Ein König bestimmt alles', 'Das Militär regiert', 'Die reichste Person regiert'], 'Das Wort kommt aus dem Griechischen: „Herrschaft des Volkes“.', 'In einer Demokratie wählen die Bürger ihre Vertreter in freien Wahlen.'),
  C('In welcher Stadt sitzt die Europäische Kommission?', ['Brüssel', 'Berlin', 'Rom', 'London'], 'Hauptstadt von Belgien.', 'Die Kommission sitzt in Brüssel. Das Parlament tagt in Straßburg und Brüssel.'),
  C('Wer wählt das Europäische Parlament?', ['Die Bürgerinnen und Bürger der EU', 'Die Könige Europas', 'Nur Politiker', 'Die Vereinten Nationen'], 'Alle fünf Jahre gibt es dafür Wahlen.', 'Das Parlament wird alle fünf Jahre direkt von den EU-Bürgern gewählt.'),
  C('Warum wurde nach dem Zweiten Weltkrieg die Zusammenarbeit begonnen, aus der die EU wurde?', ['Um Frieden zu sichern', 'Um eine Fußballliga zu gründen', 'Um Asien zu erobern'], 'Wer eng zusammenarbeitet, führt keinen Krieg gegeneinander.', 'Die Länder wollten durch gemeinsame Wirtschaft den Frieden in Europa sichern.'),
  W('Erkläre den Unterschied zwischen Europa und der EU.', 'Europa ist ein Kontinent mit über 40 Ländern. Die EU ist ein freiwilliger Zusammenschluss von 27 dieser Länder. Die Schweiz liegt zum Beispiel in Europa, gehört aber nicht zur EU.', 'Eins ist ein Kontinent, das andere ein Zusammenschluss. Nenne ein Beispielland.'),
  W('Nenne drei Voraussetzungen für den Beitritt zur EU.', 'Das Land liegt in Europa, ist eine Demokratie, achtet die Menschenrechte, hat eine funktionierende Wirtschaft und übernimmt die EU-Regeln. Alle Mitglieder müssen zustimmen.', 'Denk an Politik, Wirtschaft und Gesetze.')] },

{ id: 'g5', t: 'EU: Vorteile und Migration', test: 1, lern: [
  'EU-Bürger dürfen in jedem EU-Land wohnen, arbeiten, studieren und Rente beziehen.',
  'Vier Freiheiten im Binnenmarkt: freier Verkehr von Personen, Waren, Dienstleistungen und Geld (Kapital). Zwischen EU-Ländern gibt es keine Zölle.',
  'Migration heißt: Menschen verlegen ihren Wohnort dauerhaft in ein anderes Gebiet oder Land.',
  'Push-Faktoren drücken Menschen weg (engl. to push = drücken), etwa Krieg, Armut oder Dürre. Pull-Faktoren ziehen sie an (engl. to pull = ziehen), etwa Arbeit, Frieden oder gute Schulen.'], auf: [
  M('Welche Vorteile haben EU-Bürger?', ['In jedem EU-Land arbeiten', 'In jedem EU-Land wohnen', 'Einkaufen ohne Zoll'], ['Kostenlose Flüge', 'Keine Schulpflicht'], 'Drei passen.', 'Wohnen, arbeiten und einkaufen geht in der ganzen EU ohne besondere Erlaubnis oder Zoll.'),
  M('Was gehört zu den vier Freiheiten im EU-Binnenmarkt?', ['Personen', 'Waren', 'Dienstleistungen', 'Kapital (Geld)'], ['Wetter', 'Sprachen'], 'Es sind genau vier.', 'Frei bewegen dürfen sich Personen, Waren, Dienstleistungen und Kapital.'),
  C('Was ist ein Zoll?', ['Eine Abgabe auf Waren an der Grenze', 'Ein Ausweis', 'Eine Sprache', 'Eine Steuer auf Häuser'], 'Man zahlt ihn, wenn Waren in ein Land kommen.', 'Ein Zoll ist eine Abgabe auf eingeführte Waren. Innerhalb der EU gibt es ihn nicht.'),
  C('Du zahlst in Italien mit Euro. Welcher Vorteil ist das?', ['Du musst kein Geld umtauschen', 'Alles kostet gleich viel', 'Du bekommst Rabatt'], 'Was müsstest du in der Schweiz vorher machen?', 'In Euro-Ländern entfällt das Geldwechseln, und du kannst Preise leicht vergleichen.'),
  C('Was bedeutet Migration?', ['Menschen verlegen ihren Wohnort dauerhaft', 'Menschen machen zwei Wochen Urlaub', 'Tiere halten Winterschlaf', 'Waren werden verkauft'], 'Es geht nicht um einen kurzen Besuch.', 'Migration bedeutet, dass Menschen dauerhaft an einen anderen Ort ziehen.'),
  C('„To push“ heißt drücken. Was ist also ein Push-Faktor?', ['Ein Grund, die Heimat zu verlassen', 'Ein Grund, in ein Land zu ziehen', 'Ein Reisepass'], 'Er drückt die Menschen weg.', 'Push-Faktoren sind Gründe, die Menschen aus ihrer Heimat wegdrücken.'),
  M('Welche davon sind Push-Faktoren?', ['Krieg', 'Hunger', 'Arbeitslosigkeit im Heimatland'], ['Gute Schulen im Zielland', 'Freie Arbeitsplätze im Zielland'], 'Was treibt jemanden weg? Drei passen.', 'Krieg, Hunger und Arbeitslosigkeit in der Heimat drücken Menschen weg.'),
  M('Welche davon sind Pull-Faktoren?', ['Sicherheit im Zielland', 'Bessere Bezahlung', 'Familie lebt schon dort'], ['Dürre', 'Verfolgung'], 'Was zieht jemanden an? Drei passen.', 'Sicherheit, bessere Bezahlung und Familie vor Ort ziehen Menschen an.'),
  C('Push oder Pull? „In meiner Heimat gab es jahrelang keinen Regen, die Ernte ist kaputt.“', ['Push-Faktor', 'Pull-Faktor'], 'Geschieht das in der Heimat oder im Zielland?', 'Dürre in der Heimat ist ein Push-Faktor.'),
  C('Push oder Pull? „In Deutschland werden Pflegekräfte gesucht.“', ['Pull-Faktor', 'Push-Faktor'], 'Zieht das an oder drückt es weg?', 'Freie Arbeitsplätze im Zielland sind ein Pull-Faktor.'),
  C('Push oder Pull? „Wegen meiner Religion wurde ich verfolgt.“', ['Push-Faktor', 'Pull-Faktor'], 'Will die Person deshalb weg?', 'Verfolgung ist ein Push-Faktor.'),
  T('Wie nennt man Faktoren, die Menschen in ein Land ziehen? (___-Faktoren)', ['Pull', 'Pull-Faktoren', 'Pullfaktoren'], 'Englisch für „ziehen“.', 'Pull-Faktoren, von to pull = ziehen.'),
  W('Eine Familie zieht von einem Land in ein anderes. Nenne einen Push- und einen Pull-Faktor.', 'Push: In der Heimat gibt es Krieg oder keine Arbeit. Pull: Im Zielland ist es sicher, und die Eltern finden Arbeit.', 'Ein Grund, warum sie gehen, und ein Grund, warum sie genau dorthin gehen.'),
  W('Nenne drei Vorteile, die du als EU-Bürgerin hast.', 'Zum Beispiel: Ich darf in jedem EU-Land wohnen, arbeiten und studieren. Ich muss in vielen Ländern kein Geld umtauschen. Ich zahle keinen Zoll auf Einkäufe.', 'Denk an Reisen, Arbeiten und Bezahlen.')] },

{ id: 'g6', t: 'Klimazonen und Vegetation', test: 1, lern: [
  'Wetter ist der Zustand heute. Klima ist das durchschnittliche Wetter über mindestens 30 Jahre.',
  'Von Nord nach Süd: polare und subpolare Zone (sehr kalt), gemäßigte Zone (vier Jahreszeiten), subtropische Zone am Mittelmeer (heiße, trockene Sommer, milde, feuchte Winter).',
  'In der gemäßigten Zone gibt es zwei Formen. Seeklima im Westen: milde Winter, kühle Sommer, viel Regen. Kontinentalklima im Osten: kalte Winter, heiße Sommer, wenig Regen.',
  'Was wächst wo? Tundra: Moose, Flechten, Zwergsträucher. Nördlicher Nadelwald (Taiga): Fichten, Kiefern. Mitteleuropa: Laub- und Mischwald. Mittelmeer: Oliven, Zitronen, Wein. Steppe im Südosten: Gräser.'], auf: [
  C('Was ist der Unterschied zwischen Wetter und Klima?', ['Klima ist der Durchschnitt über viele Jahre', 'Klima gilt nur für heute', 'Es gibt keinen Unterschied', 'Wetter gibt es nur im Sommer'], 'Eins ändert sich täglich.', 'Wetter ist kurzfristig. Klima ist der Durchschnitt über mindestens 30 Jahre.'),
  O('Ordne die Klimazonen von Norden nach Süden.', ['polare Zone', 'subpolare Zone', 'gemäßigte Zone', 'subtropische Zone'], 'Beginne am Nordpol.', 'Polar, subpolar, gemäßigt, subtropisch: Es wird immer wärmer.'),
  C('In welcher Klimazone liegt Berlin?', ['gemäßigte Zone', 'polare Zone', 'subtropische Zone', 'tropische Zone'], 'Wir haben vier deutliche Jahreszeiten.', 'Deutschland liegt in der gemäßigten Zone.'),
  C('Welche Klimazone passt? „Sommer heiß und trocken, Winter mild und feucht.“', ['subtropische Zone', 'subpolare Zone', 'gemäßigte Zone', 'polare Zone'], 'Denk an Urlaub am Mittelmeer.', 'So ist das Mittelmeerklima in der subtropischen Zone.'),
  M('Was passt zum Seeklima?', ['milde Winter', 'kühle Sommer', 'viel Regen'], ['sehr kalte Winter', 'sehr trocken'], 'Das Meer gleicht Temperaturen aus. Drei passen.', 'Das Meer kühlt im Sommer und wärmt im Winter. Dazu bringt es Regen.'),
  C('Warum sind die Winter in Moskau kälter als in London?', ['Moskau liegt weit weg vom Meer', 'Moskau liegt am Nordpol', 'London liegt am Äquator', 'In Moskau scheint nie die Sonne'], 'Was gleicht Temperaturen aus?', 'Moskau hat Kontinentalklima, weil das ausgleichende Meer weit weg ist.'),
  C('Was wächst in der Tundra?', ['Moose, Flechten und Zwergsträucher', 'Olivenbäume', 'Buchenwälder', 'Palmen'], 'Es ist so kalt, dass keine hohen Bäume wachsen.', 'In der Tundra taut der Boden nur oben auf. Deshalb wachsen dort nur niedrige Pflanzen.'),
  T('Wie heißt der große nördliche Nadelwald mit einem anderen Wort?', ['Taiga', 'die Taiga', 'borealer Nadelwald'], 'Fünf Buchstaben, beginnt mit T, aber nicht Tundra.', 'Er heißt Taiga oder borealer Nadelwald.'),
  M('Welche Pflanzen sind typisch für das Mittelmeer?', ['Olivenbaum', 'Zitronenbaum', 'Weinrebe'], ['Flechten', 'Fichte'], 'Denk an italienisches Essen. Drei passen.', 'Oliven, Zitronen und Wein mögen warme, trockene Sommer.'),
  C('Welcher Wald ist typisch für Mitteleuropa?', ['Laub- und Mischwald', 'Regenwald', 'Taiga', 'Mangrovenwald'], 'Im Herbst werden die Blätter bunt.', 'Buchen und Eichen wachsen hier, oft gemischt mit Nadelbäumen.'),
  C('Wie überstehen Pflanzen am Mittelmeer die Trockenheit?', ['Mit kleinen, harten Blättern', 'Mit riesigen, weichen Blättern', 'Sie wandern nach Norden'], 'Über große Blätter verdunstet viel Wasser.', 'Kleine, ledrige Blätter verlieren wenig Wasser. Man nennt sie Hartlaubgewächse.'),
  C('Welche Landschaft besteht fast nur aus Gräsern?', ['Steppe', 'Taiga', 'Mischwald', 'Tundra'], 'Dort ist es für Bäume zu trocken.', 'In der Steppe, zum Beispiel in der Ukraine, fällt zu wenig Regen für Wälder.'),
  O('Ordne die Vegetation von Norden nach Süden.', ['Tundra', 'Nadelwald (Taiga)', 'Laub- und Mischwald', 'Hartlaubgewächse am Mittelmeer'], 'Je wärmer, desto höher und bunter wird es zuerst.', 'Tundra, Taiga, Laub- und Mischwald, Mittelmeerpflanzen.'),
  W('Erkläre, warum im hohen Norden keine Olivenbäume wachsen.', 'Olivenbäume brauchen warme Sommer und milde Winter. Im hohen Norden ist es zu kalt, der Boden ist lange gefroren und die Zeit zum Wachsen ist zu kurz.', 'Was braucht der Baum? Was fehlt im Norden?')] },

{ id: 'g7', t: 'Klimadiagramme auswerten', test: 1, lern: [
  'Ein Klimadiagramm zeigt für jeden Monat Temperatur und Niederschlag. Rote Linie = Temperatur in °C. Blaue Säulen = Niederschlag in mm.',
  'So gehst du vor: 1. Ort nennen. 2. Wärmsten und kältesten Monat ablesen. 3. Feuchtesten und trockensten Monat ablesen. 4. Klimazone bestimmen.',
  'Trocken (arid) ist ein Monat, wenn die rote Linie über der blauen Säule liegt. Feucht (humid) ist er, wenn die Säule höher ist.',
  'Die Werte in den Diagrammen hier sind gerundet.'], auf: [
  C('Was zeigen die blauen Säulen?', ['den Niederschlag', 'die Temperatur', 'die Sonnenstunden', 'den Wind'], 'Blau wie Wasser.', 'Die blauen Säulen zeigen den Niederschlag in Millimetern.', { pic: 'berlin' }),
  C('In welcher Einheit wird Niederschlag angegeben?', ['mm', '°C', 'km', 'kg'], 'Man misst, wie hoch das Wasser stehen würde.', 'Niederschlag misst man in Millimetern (mm).'),
  C('Welcher Monat ist in Berlin am wärmsten?', ['Juli', 'Januar', 'April', 'Oktober'], 'Suche den höchsten Punkt der roten Linie.', 'Die rote Linie ist im Juli mit etwa 20 °C am höchsten.', { pic: 'berlin' }),
  C('Welcher Monat ist in Berlin am kältesten?', ['Januar', 'März', 'Juli', 'November'], 'Suche den tiefsten Punkt der roten Linie.', 'Im Januar liegt die Temperatur bei etwa 1 °C.', { pic: 'berlin' }),
  C('In welchem Monat fällt in Rom am meisten Niederschlag?', ['November', 'Juli', 'März', 'Januar'], 'Suche die höchste blaue Säule.', 'Im November sind es etwa 115 mm.', { pic: 'rom' }),
  C('In welchem Monat fällt in Rom am wenigsten Niederschlag?', ['Juli', 'Dezember', 'Oktober', 'April'], 'Suche die kleinste blaue Säule.', 'Im Juli sind es nur etwa 20 mm.', { pic: 'rom' }),
  C('Wann ist ein Monat trocken (arid)?', ['Wenn die rote Linie über der blauen Säule liegt', 'Wenn die blaue Säule über der roten Linie liegt', 'Wenn es kalt ist'], 'Dann verdunstet mehr, als regnet.', 'Liegt die Temperaturlinie über der Säule, ist der Monat arid.'),
  M('Welche Monate sind in Rom trocken?', ['Juni', 'Juli', 'August'], ['Januar', 'April', 'November'], 'Wo liegt die rote Linie über der Säule? Drei Monate.', 'Von Juni bis August liegt die rote Linie über den Säulen.', { pic: 'rom' }),
  C('Hat Berlin trockene (aride) Monate?', ['Nein, alle Monate sind feucht', 'Ja, der ganze Sommer', 'Ja, nur der Januar'], 'Liegt die rote Linie irgendwo über einer Säule?', 'In Berlin sind die Säulen in jedem Monat höher als die Linie, also ist es immer humid.', { pic: 'berlin' }),
  C('Zu welcher Klimazone passt dieses Diagramm?', ['subtropische Zone', 'polare Zone', 'gemäßigte Zone'], 'Sommer heiß und trocken, Winter mild und feucht.', 'Das ist typisches Mittelmeerklima, also subtropisch.', { pic: 'rom', ohne: 1 }),
  T('Wie nennt man einen feuchten Monat mit Fachwort?', ['humid'], 'Das Gegenteil von arid, beginnt mit h.', 'Feucht = humid, trocken = arid.'),
  O('Bringe die Schritte der Auswertung in die richtige Reihenfolge.', ['Ort nennen', 'Temperaturen ablesen', 'Niederschläge ablesen', 'Klimazone bestimmen'], 'Die Lösung (Klimazone) kommt am Schluss.', 'Ort, Temperatur, Niederschlag, Klimazone.'),
  C('Wie groß ist in Rom ungefähr der Unterschied zwischen wärmstem und kältestem Monat?', ['17 °C', '5 °C', '40 °C', '25 °C'], 'Rechne 25 minus 8.', 'Der wärmste Monat hat 25 °C, der kälteste 8 °C. 25 − 8 = 17 °C.', { pic: 'rom' }),
  { k: 'w', pic: 'rom', q: 'Werte das Klimadiagramm von Rom in vier bis fünf Sätzen aus.', e: 'Das Diagramm zeigt das Klima von Rom in Italien. Am wärmsten ist es im Juli und August mit etwa 25 °C, am kältesten im Januar mit 8 °C. Der meiste Niederschlag fällt im November mit 115 mm, der wenigste im Juli mit 20 mm. Von Juni bis August ist es trocken. Rom liegt in der subtropischen Zone.', h: 'Nutze die vier Schritte: Ort, Temperatur, Niederschlag, Klimazone.' }] }
]},

{ id: 'nawi', name: 'NaWi', lang: 'Naturwissenschaften', farbe: 'mint', pakete: [
{ id: 'n1', t: 'Die 7 Kennzeichen des Lebens', test: 1, lern: [
  'Ein Lebewesen erkennst du daran, dass es alle sieben Kennzeichen hat: Bewegung, Stoffwechsel, Wachstum, Reizbarkeit, Fortpflanzung, Zellen, Evolution.',
  'Stoffwechsel: Stoffe aufnehmen, umwandeln und Reste ausscheiden, zum Beispiel essen, atmen, schwitzen.',
  'Reizbarkeit: auf etwas aus der Umwelt reagieren, zum Beispiel die Hand von der heißen Herdplatte ziehen.',
  'Evolution: Lebewesen verändern sich über sehr viele Generationen und passen sich an. Ein Auto bewegt sich zwar, lebt aber nicht, weil ihm andere Kennzeichen fehlen.'], auf: [
  M('Welche davon sind Kennzeichen des Lebens?', ['Wachstum', 'Stoffwechsel', 'Zellen', 'Evolution'], ['Farbe', 'Härte', 'Lautstärke'], 'Vier passen.', 'Wachstum, Stoffwechsel, Zellen und Evolution gehören zu den sieben.'),
  C('Eine Sonnenblume dreht sich zum Licht. Welches Kennzeichen zeigt sich vor allem?', ['Reizbarkeit', 'Fortpflanzung', 'Zellen', 'Evolution'], 'Das Licht löst etwas aus.', 'Die Pflanze reagiert auf den Reiz Licht. Das ist Reizbarkeit.'),
  C('Du isst ein Brot und gewinnst daraus Energie. Welches Kennzeichen ist das?', ['Stoffwechsel', 'Bewegung', 'Reizbarkeit', 'Fortpflanzung'], 'Stoffe werden aufgenommen und umgewandelt.', 'Aufnehmen, Umwandeln und Ausscheiden ist Stoffwechsel.'),
  C('Eine Katze bekommt Junge. Welches Kennzeichen ist das?', ['Fortpflanzung', 'Wachstum', 'Evolution', 'Stoffwechsel'], 'Es entstehen neue Lebewesen derselben Art.', 'Nachkommen bekommen heißt Fortpflanzung.'),
  T('Aus welchen winzigen Bausteinen bestehen alle Lebewesen?', ['Zellen', 'Zelle', 'aus Zellen'], 'Man sieht sie unter dem Mikroskop.', 'Alle Lebewesen bestehen aus Zellen, manche nur aus einer einzigen.'),
  T('Wie heißt das Kennzeichen, wenn Lebewesen sich über viele Generationen verändern?', ['Evolution'], 'Beginnt mit E.', 'Das ist die Evolution.'),
  C('Aus einem Fohlen wird ein großes Pferd. Welches Kennzeichen?', ['Wachstum', 'Fortpflanzung', 'Reizbarkeit', 'Evolution'], 'Es wird größer.', 'Größer und schwerer werden heißt Wachstum.'),
  C('Warum ist ein Auto kein Lebewesen?', ['Es wächst nicht, vermehrt sich nicht und hat keine Zellen', 'Es bewegt sich nicht', 'Es ist zu groß', 'Es ist aus Metall und deshalb zu schwer'], 'Ein Lebewesen braucht alle sieben Kennzeichen.', 'Ein Auto bewegt sich und verbraucht Benzin, aber die anderen Kennzeichen fehlen.'),
  C('Bewegen sich auch Pflanzen?', ['Ja, zum Beispiel öffnen und schließen sie Blüten', 'Nein, nie', 'Nur wenn der Wind weht'], 'Denk an ein Gänseblümchen am Abend.', 'Pflanzen bewegen sich langsam, zum Beispiel ihre Blüten und Blätter.'),
  C('Eine Kerzenflamme bewegt sich, wird größer und braucht Sauerstoff. Lebt sie?', ['Nein, sie besteht nicht aus Zellen', 'Ja, sie hat genug Kennzeichen', 'Ja, weil sie warm ist'], 'Prüfe alle sieben Kennzeichen.', 'Alle sieben müssen zutreffen. Eine Flamme hat keine Zellen und kennt keine Evolution.'),
  M('Was gehört zum Stoffwechsel?', ['Atmen', 'Essen', 'Schwitzen'], ['Winken', 'Erschrecken'], 'Es geht um Stoffe, die rein- oder rausgehen. Drei passen.', 'Beim Atmen, Essen und Schwitzen werden Stoffe aufgenommen oder abgegeben.'),
  T('Du ziehst die Hand von der heißen Herdplatte. Welches Kennzeichen zeigt sich?', ['Reizbarkeit', 'Reizbar', 'Reaktion auf Reize'], 'Hitze ist ein Reiz.', 'Du reagierst auf einen Reiz: Reizbarkeit.'),
  W('Schreibe alle 7 Kennzeichen des Lebens auf, ohne nachzusehen.', 'Bewegung, Stoffwechsel, Wachstum, Reizbarkeit, Fortpflanzung, Zellen, Evolution.', 'Anfangsbuchstaben: B, S, W, R, F, Z, E.'),
  W('Erkläre an einem Hund drei Kennzeichen des Lebens.', 'Zum Beispiel: Der Hund rennt (Bewegung). Er frisst und atmet (Stoffwechsel). Er spitzt die Ohren, wenn er ein Geräusch hört (Reizbarkeit).', 'Was macht ein Hund den ganzen Tag?')] },

{ id: 'n2', t: 'Was ist ein Wirbeltier?', test: 1, lern: [
  'Alle Wirbeltiere haben eine Wirbelsäule und ein Skelett im Inneren des Körpers. Dazu kommen ein Schädel mit Gehirn, rotes Blut und ein geschlossener Blutkreislauf.',
  'Es gibt fünf Wirbeltierklassen: Fische, Amphibien (Lurche), Reptilien (Kriechtiere), Vögel und Säugetiere.',
  'Achtung bei der Lunge: Die meisten erwachsenen Wirbeltiere atmen mit Lungen, Fische aber mit Kiemen. Die Lunge ist also kein Merkmal, das alle haben.',
  'Tiere ohne Wirbelsäule heißen Wirbellose, zum Beispiel Insekten, Spinnen, Schnecken und Regenwürmer.'], auf: [
  C('Welches Merkmal haben ALLE Wirbeltiere?', ['Wirbelsäule', 'Fell', 'Lunge', 'Flügel'], 'Der Name verrät es.', 'Jedes Wirbeltier hat eine Wirbelsäule. Eine Lunge fehlt zum Beispiel den meisten Fischen.'),
  M('Welche fünf Klassen von Wirbeltieren gibt es?', ['Fische', 'Amphibien', 'Reptilien', 'Vögel', 'Säugetiere'], ['Insekten', 'Spinnen', 'Würmer'], 'Wähle genau fünf.', 'Fische, Amphibien, Reptilien, Vögel und Säugetiere.'),
  M('Welche Tiere sind Wirbeltiere?', ['Frosch', 'Hai', 'Schlange', 'Amsel'], ['Regenwurm', 'Biene', 'Schnecke'], 'Vier davon haben ein Skelett im Körper.', 'Frosch, Hai, Schlange und Amsel haben eine Wirbelsäule.'),
  C('Ist eine Schlange ein Wirbeltier?', ['Ja, sie hat sehr viele Wirbel', 'Nein, sie ist zu biegsam', 'Nein, sie hat keine Beine'], 'Viele kleine Knochen machen sie beweglich.', 'Schlangen haben oft mehrere hundert Wirbel und sind Reptilien.'),
  T('Wie nennt man Tiere ohne Wirbelsäule?', ['Wirbellose', 'wirbellose Tiere', 'Wirbellose Tiere'], 'Wirbel-…', 'Sie heißen Wirbellose.'),
  T('Anderes Wort für Amphibien?', ['Lurche', 'Lurch'], 'Beginnt mit L.', 'Amphibien heißen auch Lurche.'),
  T('Anderes Wort für Reptilien?', ['Kriechtiere', 'Kriechtier'], 'Wie bewegen sie sich fort?', 'Reptilien heißen auch Kriechtiere.'),
  C('Zu welcher Klasse gehört der Delfin?', ['Säugetiere', 'Fische', 'Amphibien', 'Reptilien'], 'Er muss zum Atmen auftauchen und säugt seine Jungen.', 'Delfine atmen mit Lungen und säugen ihre Jungen. Sie sind Säugetiere.'),
  C('Zu welcher Klasse gehört der Pinguin?', ['Vögel', 'Fische', 'Säugetiere', 'Amphibien'], 'Er hat Federn und einen Schnabel.', 'Pinguine können nicht fliegen, sind aber Vögel.'),
  C('Zu welcher Klasse gehört die Fledermaus?', ['Säugetiere', 'Vögel', 'Reptilien', 'Amphibien'], 'Sie hat Fell und keine Federn.', 'Fledermäuse haben Fell und säugen ihre Jungen.'),
  C('Wozu dient das Skelett?', ['Es stützt den Körper und schützt Organe', 'Es verdaut Nahrung', 'Es pumpt Blut', 'Es macht Töne'], 'Denk an Schädel und Rippen.', 'Der Schädel schützt das Gehirn, die Rippen schützen Herz und Lunge.'),
  C('Was liegt gut geschützt in der Wirbelsäule?', ['Das Rückenmark', 'Das Herz', 'Der Magen', 'Die Leber'], 'Es leitet Signale vom Gehirn in den Körper.', 'Im Wirbelkanal verläuft das Rückenmark.'),
  W('Was macht ein Wirbeltier aus? Nenne mindestens drei Merkmale.', 'Wirbelsäule, Skelett im Inneren des Körpers, Schädel mit Gehirn, rotes Blut und geschlossener Blutkreislauf. Geatmet wird meist mit Lungen, bei Fischen mit Kiemen.', 'Denk an Knochen, Kopf und Blut.'),
  W('Nenne die fünf Wirbeltierklassen mit je zwei Beispielen.', 'Fische: Hecht, Forelle. Amphibien: Frosch, Molch. Reptilien: Eidechse, Schlange. Vögel: Amsel, Adler. Säugetiere: Hund, Pferd.', 'Wasser, Wasser und Land, Schuppen, Federn, Fell.')] },

{ id: 'n3', t: 'Die 5 Klassen: Merkmale', test: 1, lern: [
  'Fische: Schuppen mit Schleim, Flossen, Kiemen, Eier im Wasser, wechselwarm. Beispiele: Hecht, Forelle.',
  'Amphibien: feuchte, nackte Haut, als Larve Kiemen, später Lunge und Haut, Eier (Laich) ohne Schale im Wasser, wechselwarm. Beispiele: Frosch, Molch. Reptilien: trockene Hornschuppen, Lunge, Eier meist mit ledriger Schale an Land, wechselwarm. Beispiele: Eidechse, Schlange.',
  'Vögel: Federn, Flügel, Schnabel, Lunge, Eier mit Kalkschale, gleichwarm. Beispiele: Amsel, Adler.',
  'Säugetiere: Fell oder Haare, Lunge, bringen meist lebende Junge zur Welt und säugen sie mit Milch, gleichwarm. Beispiele: Hund, Mensch. Gleichwarm heißt: Die Körpertemperatur bleibt immer etwa gleich.'], auf: [
  C('Welche Klasse hat Federn?', ['Vögel', 'Säugetiere', 'Reptilien', 'Amphibien'], 'Sie haben auch einen Schnabel.', 'Nur heute lebende Vögel haben Federn.'),
  C('Welche Haut haben Amphibien?', ['Feucht und nackt', 'Trockene Hornschuppen', 'Fell', 'Federn'], 'Ein Frosch fühlt sich glitschig an.', 'Ihre Haut ist dünn, feucht und schleimig. Sie atmen auch darüber.'),
  C('Welche Haut haben Reptilien?', ['Trockene Hornschuppen', 'Feucht und nackt', 'Fell', 'Federn'], 'Sie schützt vor dem Austrocknen.', 'Die Hornschuppen schützen vor Austrocknung und Verletzung.'),
  M('Welche Klassen sind gleichwarm?', ['Vögel', 'Säugetiere'], ['Fische', 'Amphibien', 'Reptilien'], 'Zwei Klassen haben Federn oder Fell zum Wärmen.', 'Nur Vögel und Säugetiere halten ihre Körpertemperatur gleich.'),
  C('Was bedeutet „wechselwarm“?', ['Die Körpertemperatur hängt von der Umgebung ab', 'Das Tier wechselt sein Fell', 'Das Tier ist immer kalt', 'Das Tier lebt in warmen Ländern'], 'Warum sonnt sich eine Eidechse?', 'Wechselwarme Tiere werden mit ihrer Umgebung wärmer oder kälter.'),
  C('Womit ernähren Säugetiere ihre Jungen am Anfang?', ['Mit Milch', 'Mit Samen', 'Mit Algen', 'Mit Würmern'], 'Der Name „Säugetier“ hilft.', 'Sie säugen ihre Jungen mit Muttermilch.'),
  C('Welche Eier haben eine feste Kalkschale?', ['Vogeleier', 'Froscheier', 'Fischeier'], 'Denk ans Frühstück.', 'Vogeleier haben eine Kalkschale. Froschlaich und Fischeier haben keine.'),
  C('Wohin legen die meisten Reptilien ihre Eier?', ['An Land', 'Ins tiefe Wasser', 'Auf hohe Bäume'], 'Auch Meeresschildkröten kommen dafür an den Strand.', 'Reptilien legen Eier an Land, die Sonne wärmt sie.'),
  C('Dieses Tier hat Kiemen, Flossen und Schuppen. Welche Klasse?', ['Fische', 'Amphibien', 'Reptilien', 'Säugetiere'], 'Es lebt immer im Wasser.', 'Kiemen, Flossen und Schuppen sind Merkmale der Fische.'),
  C('Dieses Tier hat als Larve Kiemen und als Erwachsener eine Lunge. Welche Klasse?', ['Amphibien', 'Fische', 'Vögel', 'Reptilien'], 'Kaulquappe und Frosch.', 'Das gilt für Amphibien.'),
  M('Welche Tiere sind Reptilien?', ['Krokodil', 'Schildkröte', 'Eidechse'], ['Molch', 'Aal', 'Kröte'], 'Trockene Schuppen oder Panzer. Drei passen.', 'Krokodil, Schildkröte und Eidechse sind Reptilien. Molch und Kröte sind Amphibien, der Aal ist ein Fisch.'),
  M('Welche Tiere sind Amphibien?', ['Molch', 'Kröte', 'Feuersalamander'], ['Eidechse', 'Forelle', 'Blindschleiche'], 'Feuchte Haut. Drei passen.', 'Molch, Kröte und Salamander sind Amphibien. Die Blindschleiche ist eine Eidechse, also ein Reptil.'),
  C('Was unterscheidet Molch und Eidechse?', ['Der Molch hat feuchte Haut, die Eidechse trockene Schuppen', 'Der Molch hat Fell', 'Die Eidechse hat Kiemen', 'Es gibt keinen Unterschied'], 'Vergleiche die Haut.', 'Sie sehen ähnlich aus, aber der Molch ist ein Amphibium und die Eidechse ein Reptil.'),
  W('Vergleiche Vögel und Säugetiere: eine Gemeinsamkeit, zwei Unterschiede.', 'Gemeinsam: Beide sind gleichwarm und atmen mit Lungen. Unterschiede: Vögel haben Federn und legen Eier. Säugetiere haben Fell oder Haare, bringen meist lebende Junge zur Welt und säugen sie.', 'Schau auf Haut, Fortpflanzung und Körpertemperatur.')] },

{ id: 'n4', t: 'Das Vogelskelett', test: 1, lern: [
  'Ein Vogelskelett ist leicht und trotzdem stabil. Viele Knochen sind innen hohl und mit Luft gefüllt.',
  'Am großen Brustbeinkamm sitzen die starken Flugmuskeln.',
  'Der Flügel entspricht unserem Arm: Oberarmknochen, dann Elle und Speiche, dann Handknochen.',
  'Am Bein folgen Oberschenkelknochen, Unterschenkelknochen, Laufknochen und Zehen. Das Gelenk, das wie ein umgedrehtes Knie aussieht, ist eigentlich die Ferse.'],
  bild: 'vogel', auf: [
  C('Wie heißt Nummer 1?', ['Schädel', 'Becken', 'Brustbein', 'Schwanzwirbel'], 'Er schützt das Gehirn.', 'Nummer 1 ist der Schädel.', { pic: 'vogel', mark: 1 }),
  C('Wie heißt Nummer 2?', ['Halswirbel', 'Rippen', 'Schwanzwirbel', 'Zehen'], 'Sie liegen zwischen Kopf und Rumpf.', 'Nummer 2 sind die Halswirbel. Davon haben Vögel viele, deshalb ist der Hals so beweglich.', { pic: 'vogel', mark: 2 }),
  C('Wie heißt Nummer 3?', ['Oberarmknochen', 'Oberschenkelknochen', 'Elle und Speiche', 'Brustbein'], 'Er beginnt an der Schulter.', 'Nummer 3 ist der Oberarmknochen.', { pic: 'vogel', mark: 3 }),
  C('Wie heißt Nummer 4?', ['Elle und Speiche', 'Oberarmknochen', 'Handknochen', 'Rippen'], 'Zwei Knochen liegen nebeneinander, wie in deinem Unterarm.', 'Nummer 4 sind Elle und Speiche.', { pic: 'vogel', mark: 4 }),
  C('Wie heißt Nummer 5?', ['Handknochen', 'Zehen', 'Halswirbel', 'Schwanzwirbel'], 'Sie liegen ganz außen am Flügel.', 'Nummer 5 sind die Handknochen.', { pic: 'vogel', mark: 5 }),
  C('Wie heißt Nummer 6?', ['Rippen', 'Halswirbel', 'Becken', 'Laufknochen'], 'Sie schützen Herz und Lunge.', 'Nummer 6 sind die Rippen.', { pic: 'vogel', mark: 6 }),
  C('Wie heißt Nummer 7?', ['Brustbein mit Kamm', 'Becken', 'Schädel', 'Oberschenkelknochen'], 'Hier sitzen die Flugmuskeln.', 'Nummer 7 ist das Brustbein mit dem Brustbeinkamm.', { pic: 'vogel', mark: 7 }),
  C('Wie heißt Nummer 8?', ['Becken', 'Brustbein', 'Schädel', 'Rippen'], 'Hier sind die Beine befestigt.', 'Nummer 8 ist das Becken.', { pic: 'vogel', mark: 8 }),
  C('Wie heißt Nummer 9?', ['Schwanzwirbel', 'Halswirbel', 'Zehen', 'Handknochen'], 'Sie liegen ganz hinten.', 'Nummer 9 sind die Schwanzwirbel.', { pic: 'vogel', mark: 9 }),
  C('Wie heißt Nummer 10?', ['Oberschenkelknochen', 'Oberarmknochen', 'Laufknochen', 'Unterschenkelknochen'], 'Der erste Beinknochen direkt am Becken.', 'Nummer 10 ist der Oberschenkelknochen.', { pic: 'vogel', mark: 10 }),
  C('Wie heißt Nummer 11?', ['Unterschenkelknochen', 'Oberschenkelknochen', 'Elle und Speiche', 'Zehen'], 'Er kommt nach dem Oberschenkel.', 'Nummer 11 ist der Unterschenkelknochen.', { pic: 'vogel', mark: 11 }),
  C('Wie heißt Nummer 12?', ['Laufknochen', 'Oberarmknochen', 'Becken', 'Unterschenkelknochen'], 'Er liegt direkt über den Zehen.', 'Nummer 12 ist der Laufknochen.', { pic: 'vogel', mark: 12 }),
  M('Was hilft Vögeln beim Fliegen?', ['Hohle Knochen', 'Großer Brustbeinkamm', 'Leichter Schnabel ohne Zähne'], ['Schwere, massive Knochen', 'Ein dickes Fell'], 'Leicht und kräftig. Drei passen.', 'Hohle Knochen und der zahnlose Schnabel sparen Gewicht, am Kamm sitzen die Flugmuskeln.'),
  W('Erkläre, warum Vögel einen großen Brustbeinkamm haben.', 'Am Brustbeinkamm sind die starken Flugmuskeln befestigt. Sie bewegen die Flügel auf und ab. Ohne den Kamm hätten sie nicht genug Platz.', 'Was sitzt daran, und wozu braucht der Vogel das?')] },

{ id: 'n5', t: 'Kiemenatmung', test: 1, lern: [
  'Fische holen sich den Sauerstoff aus dem Wasser. Dafür haben sie Kiemen, die unter den Kiemendeckeln liegen.',
  'Schritt 1: Das Maul geht auf, die Kiemendeckel sind zu, Wasser strömt ein. Schritt 2: Das Maul geht zu, das Wasser wird an den Kiemen vorbeigedrückt und fließt unter den offenen Kiemendeckeln heraus.',
  'Die Kiemenblättchen sind sehr dünn und gut durchblutet. Sauerstoff geht aus dem Wasser ins Blut, Kohlenstoffdioxid geht aus dem Blut ins Wasser. Das heißt Gasaustausch.',
  'An der Luft kleben die Kiemenblättchen zusammen. Dann ist die Oberfläche zu klein, und der Fisch erstickt, obwohl in der Luft viel Sauerstoff ist.'], auf: [
  C('Womit atmen Fische?', ['Mit Kiemen', 'Mit Lungen', 'Mit den Flossen', 'Mit den Schuppen'], 'Sie sitzen seitlich hinter dem Kopf.', 'Fische atmen mit Kiemen.'),
  T('Welches Gas nehmen Fische aus dem Wasser auf?', ['Sauerstoff', 'O2'], 'Du brauchst es auch zum Atmen.', 'Sie nehmen Sauerstoff auf.'),
  T('Welches Gas geben sie ins Wasser ab?', ['Kohlenstoffdioxid', 'Kohlendioxid', 'CO2'], 'Es ist auch in deiner Ausatemluft. Abkürzung: CO₂.', 'Sie geben Kohlenstoffdioxid ab.'),
  O('Bringe die Kiemenatmung in die richtige Reihenfolge.', ['Maul öffnet sich', 'Wasser strömt ins Maul', 'Maul schließt sich', 'Wasser fließt an den Kiemen vorbei', 'Wasser strömt unter den Kiemendeckeln hinaus'], 'Zuerst muss Wasser hinein.', 'Maul auf, Wasser rein, Maul zu, vorbei an den Kiemen, hinten raus.'),
  C('Was machen die Kiemendeckel, während das Wasser ins Maul strömt?', ['Sie sind geschlossen', 'Sie sind weit offen', 'Sie fallen ab'], 'Sonst würde das Wasser gleich wieder herauslaufen.', 'Beim Einströmen sind die Kiemendeckel zu.'),
  C('Warum sind Kiemen rot?', ['Sie sind stark durchblutet', 'Sie sind entzündet', 'Sie enthalten Farbe aus Algen', 'Sie sind sehr heiß'], 'Was ist im Körper noch rot?', 'In den feinen Kiemenblättchen fließt viel Blut.'),
  C('Warum haben Kiemen so viele feine Blättchen?', ['Sie vergrößern die Oberfläche', 'Sie sehen hübsch aus', 'Sie machen den Fisch schwerer', 'Sie filtern Salz'], 'Mehr Fläche bedeutet mehr Platz zum Austauschen.', 'Durch die große Oberfläche kann viel Sauerstoff ins Blut gelangen.'),
  C('Wie heißt der Vorgang, bei dem Sauerstoff ins Blut und Kohlenstoffdioxid ins Wasser geht?', ['Gasaustausch', 'Verdauung', 'Metamorphose', 'Verdunstung'], 'Zwei Gase werden getauscht.', 'Das ist der Gasaustausch.'),
  C('Warum erstickt ein Fisch an Land?', ['Die Kiemenblättchen kleben zusammen', 'In der Luft ist kein Sauerstoff', 'Er vergisst zu atmen', 'Ihm wird zu warm'], 'Was passiert mit nassen Haaren, wenn du auftauchst?', 'Ohne Wasser kleben die Blättchen zusammen, die Oberfläche wird zu klein.'),
  C('Wodurch werden die Kiemen geschützt?', ['Durch die Kiemendeckel', 'Durch die Flossen', 'Durch die Rippen', 'Durch das Maul'], 'Der Name steckt schon drin.', 'Die Kiemendeckel liegen schützend darüber.'),
  C('Welches Tier atmet NICHT mit Kiemen?', ['Delfin', 'Hai', 'Karpfen', 'Junge Kaulquappe'], 'Eines ist ein Säugetier.', 'Der Delfin hat eine Lunge und muss auftauchen.'),
  M('Was stimmt über Kiemenblättchen?', ['Sie sind sehr dünn', 'Sie sind gut durchblutet'], ['Sie sind aus Knochen', 'Sie sind mit Luft gefüllt'], 'Zwei passen.', 'Dünn und gut durchblutet, so klappt der Gasaustausch.'),
  W('Erkläre die Kiemenatmung in eigenen Worten.', 'Der Fisch öffnet das Maul, und Wasser strömt hinein. Dann schließt er das Maul und drückt das Wasser an den Kiemen vorbei. In den dünnen Kiemenblättchen geht Sauerstoff ins Blut und Kohlenstoffdioxid ins Wasser. Das Wasser fließt unter den Kiemendeckeln hinaus.', 'Beginne mit dem Maul und ende bei den Kiemendeckeln. Nenne beide Gase.'),
  W('Warum stirbt ein Fisch an der Luft, obwohl dort viel Sauerstoff ist?', 'An der Luft kleben die Kiemenblättchen zusammen. Dadurch wird die Oberfläche viel zu klein, und es kommt nicht genug Sauerstoff ins Blut.', 'Was passiert mit den feinen Blättchen?')] },

{ id: 'n6', t: 'Von der Kaulquappe zum Frosch', test: 1, lern: [
  'Metamorphose bedeutet Verwandlung: Aus der Larve (Kaulquappe) wird ein ganz anders gebauter Frosch.',
  'Reihenfolge: Laich (Eier im Wasser), Kaulquappe mit äußeren Kiemen, Kaulquappe mit inneren Kiemen, Hinterbeine wachsen, Vorderbeine wachsen, Schwanz bildet sich zurück, junger Frosch geht an Land.',
  'Die Kaulquappe lebt im Wasser, atmet mit Kiemen, hat einen Ruderschwanz und frisst vor allem Algen.',
  'Der Frosch lebt an Land und im Wasser, atmet mit Lunge und Haut, hat vier Beine und frisst Insekten und andere kleine Tiere.'], auf: [
  O('Bringe die Entwicklung in die richtige Reihenfolge.', ['Laich', 'Kaulquappe mit äußeren Kiemen', 'Kaulquappe mit Hinterbeinen', 'Kaulquappe mit vier Beinen', 'Junger Frosch'], 'Am Anfang stehen die Eier.', 'Laich, äußere Kiemen, Hinterbeine, Vorderbeine, junger Frosch.'),
  T('Wie nennt man die Eier des Frosches?', ['Laich', 'Froschlaich'], 'Ein kurzes Wort mit L.', 'Froscheier heißen Laich.'),
  T('Wie heißt die Verwandlung mit Fachwort?', ['Metamorphose'], 'Beginnt mit Meta…', 'Metamorphose.'),
  C('Welche Beine wachsen zuerst?', ['Die Hinterbeine', 'Die Vorderbeine', 'Alle gleichzeitig'], 'Es sind die, mit denen der Frosch springt.', 'Zuerst wachsen die Hinterbeine.'),
  C('Was passiert mit dem Schwanz?', ['Er bildet sich zurück', 'Er fällt auf einmal ab', 'Er wird zum Bein', 'Er bleibt für immer'], 'Der Körper baut ihn langsam ab.', 'Der Schwanz wird abgebaut, der Körper nutzt die Stoffe weiter.'),
  C('Womit atmet eine junge Kaulquappe?', ['Mit Kiemen', 'Mit Lungen', 'Mit dem Schwanz'], 'Sie lebt nur im Wasser.', 'Kaulquappen atmen mit Kiemen, erst außen, dann innen.'),
  M('Womit atmet ein erwachsener Frosch?', ['Lunge', 'Haut'], ['Kiemen', 'Schwimmhäute'], 'Zwei passen. Seine Haut ist feucht.', 'Frösche atmen mit der Lunge und über die feuchte Haut.'),
  C('Was frisst eine Kaulquappe vor allem?', ['Algen', 'Fliegen', 'Mäuse', 'Gras'], 'Sie raspelt etwas von Steinen ab.', 'Kaulquappen fressen vor allem Algen, der Frosch frisst Insekten.'),
  C('Womit fängt ein Frosch Insekten?', ['Mit der klebrigen Zunge', 'Mit den Zehen', 'Mit dem Schwanz', 'Mit den Kiemen'], 'Sie schnellt heraus.', 'Die klebrige Zunge schnellt heraus und fängt die Beute.'),
  C('Wo legt ein Froschweibchen die Eier ab?', ['Im Wasser', 'Im Nest auf dem Baum', 'Im trockenen Sand'], 'Die Eier haben keine Schale.', 'Der Laich würde an Land austrocknen.'),
  C('Was schützt die Eier im Laich?', ['Eine Gallerthülle', 'Eine Kalkschale', 'Federn', 'Ein Panzer'], 'Sie ist durchsichtig und glibberig.', 'Die Gallerthülle schützt und quillt im Wasser auf.'),
  C('Was bedeutet Amphibium wörtlich?', ['Doppelt lebend', 'Grünes Tier', 'Wassertier', 'Springer'], 'Wasser und Land.', 'Es kommt aus dem Griechischen: Leben im Wasser und an Land.'),
  W('Vergleiche Kaulquappe und Frosch bei Atmung, Fortbewegung und Nahrung.', 'Atmung: Kaulquappe mit Kiemen, Frosch mit Lunge und Haut. Fortbewegung: Kaulquappe schwimmt mit dem Ruderschwanz, Frosch springt und schwimmt mit den Beinen. Nahrung: Kaulquappe frisst vor allem Algen, Frosch frisst Insekten.', 'Mach drei kurze Zeilen.'),
  W('Beschreibe die Metamorphose des Frosches in der richtigen Reihenfolge.', 'Aus dem Laich schlüpfen Kaulquappen mit äußeren Kiemen. Später liegen die Kiemen innen. Dann wachsen die Hinterbeine und danach die Vorderbeine. Die Lunge entwickelt sich, der Schwanz bildet sich zurück, und der junge Frosch geht an Land.', 'Eier, Kiemen, Hinterbeine, Vorderbeine, Schwanz.')] }
]},

{ id: 'mathe', name: 'Mathe', lang: 'Mathematik', farbe: 'blau', pakete: [
{ id: 'm1', t: 'Brüche kürzen und erweitern', lern: [
  'Erweitern: Zähler und Nenner mit derselben Zahl malnehmen. 2/3 erweitert mit 4 ist 8/12.',
  'Kürzen: Zähler und Nenner durch dieselbe Zahl teilen. 8/12 gekürzt mit 4 ist 2/3.',
  'Der Wert des Bruchs bleibt dabei immer gleich.',
  'Brüche schreibst du hier mit Schrägstrich, zum Beispiel 3/4.'], neu: [
  ...Array(5).fill(() => { const n = P([3, 4, 5, 7, 8]), z = P([1, 2, 3].filter(x => x < n && ggt(x, n) === 1)), f = R(2, 9); return T(`Kürze vollständig: ${z * f}/${n * f}`, [`${z}/${n}`], `Durch welche Zahl kannst du ${z * f} und ${n * f} beide teilen? Probiere ${f}.`, `${z * f} : ${f} = ${z} und ${n * f} : ${f} = ${n}. Ergebnis: ${z}/${n}`); }),
  ...Array(4).fill(() => { const n = P([3, 4, 5, 6, 7]), z = n - 1, f = R(2, 9); return T(`Erweitere ${z}/${n} mit ${f}.`, [`${z * f}/${n * f}`], `Rechne oben und unten mal ${f}.`, `${z} · ${f} = ${z * f} und ${n} · ${f} = ${n * f}. Ergebnis: ${z * f}/${n * f}`); }),
  ...Array(3).fill(() => { const n = P([3, 4, 5]), z = n - 1, f = R(3, 8); return T(`Welche Zahl fehlt? ${z}/${n} = ?/${n * f}`, [String(z * f)], `Von ${n} zu ${n * f}: Mit welcher Zahl wurde malgenommen?`, `${n} · ${f} = ${n * f}, also ${z} · ${f} = ${z * f}.`); }),
  ...Array(4).fill(() => { const n = P([5, 7, 9]), a = R(1, n - 2), m = n + P([2, 4]); return C(`Welcher Bruch ist größer?`, [`${a}/${n}`, `${a}/${m}`], 'Die Zähler sind gleich. In mehr Teile geteilt heißt: Jedes Stück ist kleiner.', `Bei gleichem Zähler ist der Bruch mit dem kleineren Nenner größer: ${a}/${n}.`); })] },
{ id: 'm2', t: 'Brüche addieren und subtrahieren', lern: [
  'Gleicher Nenner: Nur die Zähler rechnen, der Nenner bleibt. 2/7 + 3/7 = 5/7.',
  'Verschiedene Nenner: Erst auf denselben Nenner bringen (Hauptnenner), dann rechnen.',
  'Beispiel: 1/2 + 1/3. Hauptnenner 6. Das ist 3/6 + 2/6 = 5/6.',
  'Am Ende kürzen, wenn es geht.'], neu: [
  ...Array(5).fill(() => { const n = P([7, 9, 11, 13]), a = R(1, n - 3), b = R(1, n - a - 1), r = kurz(a + b, n); return T(`${a}/${n} + ${b}/${n} = ?`, [r, `${a + b}/${n}`], `Der Nenner ${n} bleibt. Rechne nur oben.`, `${a} + ${b} = ${a + b}, also ${a + b}/${n}${r !== `${a + b}/${n}` ? ', gekürzt ' + r : ''}.`); }),
  ...Array(3).fill(() => { const n = P([7, 9, 11]), a = R(4, n - 1), b = R(1, a - 1), r = kurz(a - b, n); return T(`${a}/${n} − ${b}/${n} = ?`, [r, `${a - b}/${n}`], `Der Nenner ${n} bleibt. Rechne nur oben minus.`, `${a} − ${b} = ${a - b}, also ${a - b}/${n}${r !== `${a - b}/${n}` ? ', gekürzt ' + r : ''}.`); }),
  ...Array(5).fill(() => { const [x, y] = P([[2, 3], [3, 4], [2, 5], [3, 5], [4, 5]]), h = x * y; return T(`1/${x} + 1/${y} = ?`, [`${x + y}/${h}`], `Hauptnenner: ${x} · ${y} = ${h}.`, `1/${x} = ${y}/${h} und 1/${y} = ${x}/${h}. Zusammen ${x + y}/${h}.`); }),
  ...Array(3).fill(() => { const [x, y] = P([[2, 3], [3, 4], [2, 5], [3, 5]]), h = x * y; return T(`1/${x} − 1/${y} = ?`, [kurz(y - x, h), `${y - x}/${h}`], `Bringe beide auf den Nenner ${h}.`, `${y}/${h} − ${x}/${h} = ${y - x}/${h}.`); })] },
{ id: 'm3', t: 'Dezimalzahlen', lern: [
  'Beim Plus- und Minusrechnen stehen die Kommas genau untereinander.',
  'Mal 10: Das Komma rückt eine Stelle nach rechts. Geteilt durch 10: eine Stelle nach links.',
  'Beim Malnehmen rechnest du erst ohne Komma. Das Ergebnis hat so viele Nachkommastellen wie beide Zahlen zusammen.',
  'Beispiel: 0,3 · 0,4. Rechne 3 · 4 = 12, dann zwei Stellen: 0,12.'], neu: [
  ...Array(4).fill(() => { const a = R(11, 89) / 10, b = R(101, 899) / 100; return T(`${de(a)} + ${de(b)} = ?`, [de(a + b)], 'Schreibe die Kommas untereinander und hänge eine Null an.', `Ergebnis: ${de(a + b)}`); }),
  ...Array(4).fill(() => { const b = R(11, 49) / 10, a = b + R(101, 499) / 100; return T(`${de(a)} − ${de(b)} = ?`, [de(a - b)], 'Kommas untereinander, dann von rechts nach links rechnen.', `Ergebnis: ${de(a - b)}`); }),
  ...Array(3).fill(() => { const a = R(101, 999) / 100, f = P([10, 100]); return T(`${de(a)} · ${f} = ?`, [de(a * f)], `${f} hat ${f === 10 ? 'eine Null' : 'zwei Nullen'}. So viele Stellen rückt das Komma nach rechts.`, `Ergebnis: ${de(a * f)}`); }),
  ...Array(3).fill(() => { const a = R(2, 9), b = R(2, 9); return T(`${de(a / 10)} · ${de(b / 10)} = ?`, [de(a * b / 100)], `Rechne erst ${a} · ${b}, dann zwei Nachkommastellen.`, `${a} · ${b} = ${a * b}, also ${de(a * b / 100)}.`); }),
  ...Array(2).fill(() => { const [d, b] = P([['0,5', '1/2'], ['0,25', '1/4'], ['0,75', '3/4'], ['0,2', '1/5'], ['0,1', '1/10']]); return T(`Schreibe ${b} als Dezimalzahl.`, [d], 'Teile oben durch unten.', `${b} = ${d}`); })] },
{ id: 'm4', t: 'Prozent', lern: [
  'Prozent heißt „von hundert“. 1 % = 1/100, 100 % ist das Ganze.',
  'Wichtige Werte: 50 % = 1/2, 25 % = 1/4, 10 % = 1/10, 20 % = 1/5, 75 % = 3/4.',
  'So rechnest du: erst 10 % oder 1 % ausrechnen, dann hochrechnen.',
  'Beispiel: 30 % von 80 €. 10 % sind 8 €, also sind 30 % 24 €.'], neu: [
  ...Array(5).fill(() => { const p = P([10, 20, 30, 40, 60, 70]), g = R(2, 15) * 10; return T(`Wie viel sind ${p} % von ${g}?`, [String(p * g / 100)], `10 % von ${g} sind ${g / 10}. Wie oft brauchst du das?`, `10 % = ${g / 10}, mal ${p / 10} = ${p * g / 100}.`); }),
  ...Array(3).fill(() => { const p = P([25, 50, 75]), g = R(2, 15) * 4; return T(`Wie viel sind ${p} % von ${g}?`, [String(p * g / 100)], p === 50 ? '50 % ist die Hälfte.' : `25 % ist ein Viertel. ${g} : 4 = ${g / 4}.`, `Ergebnis: ${p * g / 100}`); }),
  ...Array(3).fill(() => { const [p, b] = P([[50, '1/2'], [25, '1/4'], [75, '3/4'], [20, '1/5'], [10, '1/10']]); return C(`Welcher Bruch passt zu ${p} %?`, [b, ...['1/2', '1/4', '3/4', '1/5', '1/10'].filter(x => x !== b).slice(0, 3)], `${p} % = ${p}/100. Kürze.`, `${p}/100 = ${b}`); }),
  ...Array(3).fill(() => { const g = P([20, 40, 50, 60, 80]), p = P([10, 20, 50]); return T(`Eine Jacke kostet ${g} €. Du bekommst ${p} % Rabatt. Wie viel Euro zahlst du?`, [String(g - p * g / 100), `${g - p * g / 100} €`], `Rechne erst ${p} % von ${g} aus und ziehe es ab.`, `${p} % von ${g} € sind ${p * g / 100} €. ${g} − ${p * g / 100} = ${g - p * g / 100} €.`); }),
  ...Array(2).fill(() => { const t = P([5, 10, 15]); return T(`${t} von 20 Kindern haben ein Haustier. Wie viel Prozent sind das? (nur die Zahl)`, [String(t * 5), t * 5 + '%', t * 5 + ' %'], 'Erweitere den Bruch auf Hundertstel: mal 5.', `${t}/20 = ${t * 5}/100 = ${t * 5} %`); })] },
{ id: 'm5', t: 'Winkel, Fläche und Volumen', lern: [
  'Spitzer Winkel: kleiner als 90°. Rechter Winkel: genau 90°. Stumpfer Winkel: zwischen 90° und 180°. Gestreckter Winkel: 180°.',
  'In jedem Dreieck sind alle drei Winkel zusammen 180°.',
  'Rechteck: Fläche = Länge · Breite. Umfang = alle Seiten zusammen.',
  'Quader: Volumen = Länge · Breite · Höhe, Einheit cm³.'], neu: [
  ...Array(4).fill(() => { const [n, w] = P([['spitzer Winkel', R(10, 85)], ['stumpfer Winkel', R(95, 175)], ['rechter Winkel', 90], ['gestreckter Winkel', 180]]); return C(`Wie nennt man einen Winkel mit ${w}°?`, [n, ...['spitzer Winkel', 'stumpfer Winkel', 'rechter Winkel', 'gestreckter Winkel'].filter(x => x !== n)], 'Vergleiche mit 90° und 180°.', `${w}° ist ein ${n}.`); }),
  ...Array(4).fill(() => { const a = R(30, 80), b = R(30, 80); return T(`Ein Dreieck hat die Winkel ${a}° und ${b}°. Wie groß ist der dritte? (nur die Zahl)`, [String(180 - a - b), 180 - a - b + '°'], 'Alle drei zusammen sind 180°.', `180 − ${a} − ${b} = ${180 - a - b}°`); }),
  ...Array(3).fill(() => { const a = R(4, 12), b = R(3, 9); return T(`Rechteck: ${a} cm lang, ${b} cm breit. Wie groß ist die Fläche in cm²? (nur die Zahl)`, [String(a * b)], 'Länge mal Breite.', `${a} · ${b} = ${a * b} cm²`); }),
  ...Array(2).fill(() => { const a = R(4, 12), b = R(3, 9); return T(`Rechteck: ${a} cm lang, ${b} cm breit. Wie groß ist der Umfang in cm? (nur die Zahl)`, [String(2 * (a + b))], 'Jede Seite kommt zweimal vor.', `2 · ${a} + 2 · ${b} = ${2 * (a + b)} cm`); }),
  ...Array(3).fill(() => { const a = R(2, 6), b = R(2, 5), c = R(2, 10); return T(`Quader: ${a} cm lang, ${b} cm breit, ${c} cm hoch. Wie groß ist das Volumen in cm³? (nur die Zahl)`, [String(a * b * c)], `Rechne erst ${a} · ${b} = ${a * b}.`, `${a} · ${b} · ${c} = ${a * b * c} cm³`); })] }
]},

{ id: 'deutsch', name: 'Deutsch', lang: 'Deutsch', farbe: 'rosa', pakete: [
{ id: 'd1', t: 'das oder dass?', lern: [
  'Ersatzprobe: Kannst du „dieses“, „jenes“ oder „welches“ einsetzen? Dann schreibst du „das“.',
  'Geht das nicht, schreibst du „dass“.',
  '„dass“ leitet einen Nebensatz ein und steht oft nach Verben wie glauben, hoffen, wissen, sagen, freuen.',
  'Vor „dass“ steht meistens ein Komma.'], auf: [
  ...[['Ich hoffe, ___ du morgen kommst.', 1], ['___ Buch liegt auf dem Tisch.', 0], ['Das Kleid, ___ ich gekauft habe, ist blau.', 0], ['Sie weiß, ___ sie recht hat.', 1], ['Ich finde ___ richtig gut.', 0], ['Er sagt, ___ er krank ist.', 1], ['Das Tier, ___ im Käfig sitzt, ist ein Hamster.', 0], ['Es ist schön, ___ wir Ferien haben.', 1], ['Glaubst du, ___ es heute schneit?', 1], ['Ist ___ dein Fahrrad?', 0], ['Das Spiel war so spannend, ___ alle aufsprangen.', 1], ['Das Lied, ___ gerade läuft, mag ich.', 0]].map(([s, d]) => { const a = d ? 'dass' : 'das'; return C(s.replace(/^___/, '___'), d ? ['dass', 'das'] : ['das', 'dass'], 'Setze „dieses“ oder „welches“ ein. Klingt es richtig?', d ? 'Man kann nicht „dieses“ oder „welches“ einsetzen, also dass.' : 'Man kann „dieses“ oder „welches“ einsetzen, also das.'); }),
  W('Schreibe zwei Sätze mit „dass“ und zwei Sätze mit „das“.', 'Beispiele: Ich freue mich, dass du da bist. Ich glaube, dass es regnet. Das Haus ist alt. Das Eis, das ich esse, schmeckt nach Mango.', 'Beginne mit „Ich glaube, …“ und „Ich hoffe, …“.')] },
{ id: 'd2', t: 'Wortarten', lern: [
  'Nomen (Namenwort): Haus, Freude. Verb (Tunwort): laufen, sein. Adjektiv (Wiewort): schnell, blau.',
  'Artikel: der, die, das, ein, eine. Personalpronomen: ich, du, er, sie, es, wir, ihr, sie.',
  'Präposition: auf, unter, neben, mit, ohne. Konjunktion (Bindewort): und, oder, aber, weil, dass.',
  'Adverbien sagen wann, wo oder wie: heute, dort, gern. Man kann sie nicht steigern wie Adjektive.'], auf: [
  ...[['Schönheit', 'Nomen', 'Kannst du „die“ davorsetzen?'], ['rennen', 'Verb', 'Kann man das tun?'], ['mutig', 'Adjektiv', 'Mutig, mutiger, am mutigsten.'], ['unter', 'Präposition', 'Wo liegt die Katze? ___ dem Tisch.'], ['weil', 'Konjunktion', 'Es verbindet zwei Satzteile.'], ['wir', 'Personalpronomen', 'Ich, du, er, sie, es …'], ['gestern', 'Adverb', 'Es antwortet auf „Wann?“ und lässt sich nicht steigern.'], ['ohne', 'Präposition', 'Das Gegenteil von „mit“.'], ['Mut', 'Nomen', 'Kannst du „der“ davorsetzen?'], ['aber', 'Konjunktion', 'Es verbindet zwei Satzteile.']].map(([w, a, h]) => C(`Welche Wortart ist „${w}“?`, [a, ...['Nomen', 'Verb', 'Adjektiv', 'Präposition', 'Konjunktion', 'Personalpronomen', 'Adverb'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3)], h, `„${w}“ ist ein(e) ${a}.`)),
  M('Welche Wörter sind Adjektive?', ['leise', 'freundlich', 'rund'], ['Freund', 'laufen', 'neben'], 'Du kannst fragen: Wie ist es? Drei passen.', 'leise, freundlich und rund beschreiben, wie etwas ist.'),
  M('Welche Wörter schreibt man groß?', ['HOFFNUNG', 'FREIHEIT', 'ERGEBNIS'], ['HOFFEN', 'FREI', 'LANGSAM'], 'Achte auf -ung, -heit, -nis. Drei passen.', 'Wörter auf -ung, -heit, -keit und -nis sind Nomen und werden großgeschrieben.'),
  T('Bilde ein Nomen aus „krank“. (die …)', ['Krankheit', 'die Krankheit'], 'Hänge -heit an.', 'die Krankheit'),
  W('Schreibe einen Satz und bestimme von jedem Wort die Wortart.', 'Beispiel: Die (Artikel) kleine (Adjektiv) Katze (Nomen) schläft (Verb) auf (Präposition) dem (Artikel) Sofa (Nomen).', 'Halte den Satz kurz.')] },
{ id: 'd3', t: 'Satzglieder bestimmen', lern: [
  'Subjekt: Wer oder was? Prädikat: Was tut jemand? Was geschieht?',
  'Dativobjekt: Wem? Akkusativobjekt: Wen oder was?',
  'Adverbiale Bestimmungen: Zeit (Wann?), Ort (Wo? Wohin?), Art und Weise (Wie?), Grund (Warum?).',
  'Umstellprobe: Wörter, die beim Umstellen zusammenbleiben, sind ein Satzglied.'], auf: [
  ...[['Mia', 'Mia schenkt ihrer Oma eine Blume.', 'Subjekt', 'Wer schenkt?'], ['ihrer Oma', 'Mia schenkt ihrer Oma eine Blume.', 'Dativobjekt', 'Wem schenkt Mia etwas?'], ['eine Blume', 'Mia schenkt ihrer Oma eine Blume.', 'Akkusativobjekt', 'Wen oder was schenkt Mia?'], ['schenkt', 'Mia schenkt ihrer Oma eine Blume.', 'Prädikat', 'Was tut Mia?'], ['Morgen', 'Morgen fahren wir nach Hamburg.', 'Adverbiale der Zeit', 'Wann fahren wir?'], ['nach Hamburg', 'Morgen fahren wir nach Hamburg.', 'Adverbiale des Ortes', 'Wohin fahren wir?'], ['wir', 'Morgen fahren wir nach Hamburg.', 'Subjekt', 'Wer fährt?'], ['wegen des Regens', 'Das Spiel fällt wegen des Regens aus.', 'Adverbiale des Grundes', 'Warum fällt es aus?'], ['den Ball', 'Der Hund bringt dem Jungen den Ball.', 'Akkusativobjekt', 'Wen oder was bringt der Hund?'], ['dem Jungen', 'Der Hund bringt dem Jungen den Ball.', 'Dativobjekt', 'Wem bringt er ihn?']].map(([t, s, a, h]) => C(`${s} Welches Satzglied ist „${t}“?`, [a, ...['Subjekt', 'Prädikat', 'Dativobjekt', 'Akkusativobjekt', 'Adverbiale der Zeit', 'Adverbiale des Ortes'].filter(x => x !== a).sort(() => Math.random() - .5).slice(0, 3)], h, `Frage: ${h} Antwort: „${t}“. Das ist das ${a.startsWith('Adv') ? 'Satzglied ' : ''}${a}.`)),
  T('Mit welcher Frage findest du das Dativobjekt? (ein Wort)', ['Wem', 'Wem?'], 'Es reimt sich fast auf „dem“.', 'Wem?'),
  C('Wie viele Satzglieder hat der Satz? „Der alte Mann liest abends die Zeitung.“', ['4', '7', '3', '5'], 'Stelle um: Abends | liest | der alte Mann | die Zeitung.', 'Der alte Mann | liest | abends | die Zeitung: vier Satzglieder.'),
  W('Stelle den Satz zweimal um: „Leon spielt am Nachmittag im Park Fußball.“', 'Am Nachmittag spielt Leon im Park Fußball. Im Park spielt Leon am Nachmittag Fußball.', 'Das Prädikat „spielt“ bleibt immer an zweiter Stelle.')] },
{ id: 'd4', t: 'Zeitformen', lern: [
  'Präsens: ich gehe. Präteritum: ich ging. Futur I: ich werde gehen.',
  'Perfekt: haben oder sein im Präsens + Partizip. Ich bin gegangen.',
  'Plusquamperfekt: haben oder sein im Präteritum + Partizip. Ich war gegangen. Es passierte noch vor etwas anderem.',
  'Geschichten erzählt man meist im Präteritum, mündlich nutzt man oft das Perfekt.'], auf: [
  ...[['Ich habe gelacht.', 'Perfekt'], ['Er schwamm im See.', 'Präteritum'], ['Wir werden gewinnen.', 'Futur I'], ['Sie hatte das Buch gelesen.', 'Plusquamperfekt'], ['Du singst schön.', 'Präsens'], ['Sie waren schon gegangen.', 'Plusquamperfekt'], ['Ich bin gerannt.', 'Perfekt']].map(([s, a]) => C(`Welche Zeitform? „${s}“`, [a, ...['Präsens', 'Präteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I'].filter(x => x !== a)], 'Schau auf das Hilfsverb: habe/bin, hatte/war oder werde? Oder gibt es keins?', `Das ist ${a}.`)),
  ...[['gehen', 'ging'], ['schreiben', 'schrieb'], ['essen', 'aß'], ['laufen', 'lief'], ['finden', 'fand']].map(([i, p]) => T(`Präteritum: ${i} – ich …`, [p, 'ich ' + p, p.replace('ß', 'ss')], 'Gestern … ich.', `ich ${p}`)),
  C('Welcher Satz ist richtig?', ['Nachdem sie gegessen hatte, ging sie schlafen.', 'Nachdem sie isst, ging sie schlafen.', 'Nachdem sie essen wird, ging sie schlafen.'], 'Was passierte zuerst? Dafür brauchst du das Plusquamperfekt.', 'Nach „nachdem“ steht das Plusquamperfekt, wenn der Hauptsatz im Präteritum steht.'),
  W('Erzähle in drei Sätzen im Präteritum, was du gestern gemacht hast.', 'Beispiel: Gestern stand ich um acht Uhr auf. Dann traf ich meine Freundin im Park. Am Abend aßen wir zusammen Pizza.', 'Prüfe jedes Verb: Passt „gestern“ davor?')] }
]},

{ id: 'englisch', name: 'Englisch', lang: 'Englisch', farbe: 'orange', pakete: [
{ id: 'e1', t: 'Simple past', lern: [
  'Das simple past nimmst du für Dinge, die vorbei sind. Signalwörter: yesterday, last week, two days ago.',
  'Regelmäßige Verben: -ed anhängen. play – played, stop – stopped, try – tried.',
  'Unregelmäßige Verben musst du lernen: go – went, see – saw, have – had.',
  'Verneinung und Fragen mit did, das Verb bleibt in der Grundform: I didn’t go. Did you go?'], auf: [
  ...[['go', 'went'], ['see', 'saw'], ['buy', 'bought'], ['eat', 'ate'], ['write', 'wrote'], ['take', 'took']].map(([i, p]) => T(`Simple past von „${i}“?`, [p], 'Es ist unregelmäßig. Yesterday I …', `${i} – ${p}`)),
  ...[['play', 'played'], ['stop', 'stopped'], ['carry', 'carried']].map(([i, p]) => T(`Simple past von „${i}“?`, [p], 'Regelmäßig mit -ed. Achte auf die Rechtschreibung am Ende.', `${i} – ${p}`)),
  C('I ___ to school yesterday.', ['walked', 'walk', 'walks', 'am walking'], 'yesterday ist ein Signalwort.', 'Yesterday verlangt simple past: walked.'),
  C('She ___ like the film.', ['didn’t', 'doesn’t liked', 'not', 'didn’t liked'], 'Verneinung mit did + not.', 'She didn’t like the film. Nach didn’t steht die Grundform.'),
  C('___ you see Tom last week?', ['Did', 'Do', 'Were', 'Have'], 'Frage in der Vergangenheit.', 'Did you see Tom last week?'),
  C('We ___ at home last night.', ['were', 'was', 'are', 'did'], 'I was, you were, we …', 'we were'),
  W('Schreibe drei englische Sätze über dein letztes Wochenende.', 'Example: On Saturday I met my friend. We watched a film and ate pizza. I didn’t do my homework.', 'Nutze went, saw, played oder ate.')] },
{ id: 'e2', t: 'Comparison of adjectives', lern: [
  'Kurze Adjektive: -er und the -est. small – smaller – the smallest.',
  'Lange Adjektive: more und the most. beautiful – more beautiful – the most beautiful.',
  'Unregelmäßig: good – better – the best, bad – worse – the worst.',
  'Vergleiche: bigger than (größer als), as big as (so groß wie).'], auf: [
  ...[['small', 'smaller'], ['big', 'bigger'], ['happy', 'happier'], ['good', 'better'], ['bad', 'worse'], ['interesting', 'more interesting']].map(([a, b]) => T(`Steigere: ${a} – … (1. Stufe)`, [b], 'Kurz: -er. Lang: more. Oder ist es unregelmäßig?', `${a} – ${b}`)),
  ...[['tall', 'the tallest'], ['expensive', 'the most expensive'], ['good', 'the best']].map(([a, b]) => T(`Höchste Stufe von „${a}“: the …`, [b, b.slice(4)], 'Kurz: -est. Lang: most.', b)),
  C('My bag is heavier ___ yours.', ['than', 'as', 'then', 'like'], 'Bei „als“ im Vergleich.', 'heavier than = schwerer als. Then heißt „dann“.'),
  C('Tim is as old ___ Lisa.', ['as', 'than', 'like', 'then'], 'so … wie', 'as old as = so alt wie'),
  C('This is the ___ day of my life!', ['best', 'better', 'goodest', 'most good'], 'good – better – …', 'the best day'),
  C('Maths is ___ than art.', ['more difficult', 'difficulter', 'most difficult', 'the difficult'], 'difficult ist ein langes Wort.', 'more difficult than'),
  W('Vergleiche zwei Tiere in drei englischen Sätzen.', 'Example: An elephant is bigger than a mouse. A mouse is faster than a snail. I think cats are more beautiful than dogs.', 'Benutze than mindestens zweimal.')] },
{ id: 'e3', t: 'Future: will und going to', lern: [
  'going to: für Pläne, die schon feststehen. I am going to visit my aunt.',
  'will: für Vermutungen, Versprechen und spontane Entscheidungen. I think it will rain.',
  'going to braucht eine Form von be: I am, you are, he is, we are, they are.',
  'Verneinung: I’m not going to … und I won’t …'], auf: [
  C('We ___ going to visit London next week.', ['are', 'is', 'am', 'will'], 'we + Form von be', 'we are going to'),
  C('She ___ going to play handball.', ['is', 'are', 'am', 'will'], 'she + Form von be', 'she is going to'),
  C('„The phone is ringing.“ – „I ___ answer it!“', ['will', 'am going to', 'going to', 'am'], 'Das entscheidest du spontan.', 'Spontane Entscheidung: I will (I’ll) answer it.'),
  C('I think it ___ rain tomorrow.', ['will', 'is', 'going to', 'does'], 'Nach „I think“ steht eine Vermutung.', 'I think it will rain.'),
  C('Was ist ein fester Plan?', ['I’m going to meet Anna at five.', 'Maybe I’ll be rich one day.', 'I think he will win.'], 'Suche going to und eine genaue Zeit.', 'Ein fester Plan steht mit going to.'),
  T('Kurzform von „will not“?', ['won’t', "won't"], 'Es ist nicht „willn’t“.', 'will not = won’t'),
  T('Kurzform von „I will“?', ['I’ll', "I'll"], 'Mit Apostroph und zwei l.', 'I will = I’ll'),
  T('Setze ein: They are ___ to buy a dog. (go)', ['going'], 'Die -ing-Form von go.', 'They are going to buy a dog.'),
  C('Übersetze: „Ich werde dir helfen.“ (Versprechen)', ['I will help you.', 'I am helping you yesterday.', 'I helped you.'], 'Versprechen stehen mit will.', 'I will help you.'),
  C('What ___ you going to do on Sunday?', ['are', 'is', 'do', 'will'], 'you + Form von be', 'What are you going to do?'),
  O('Bilde einen Satz.', ['I', 'am', 'not', 'going to', 'eat', 'meat'], 'Subjekt, be, not, going to, Verb.', 'I am not going to eat meat.'),
  W('Schreibe zwei Pläne für die Ferien mit going to und eine Vermutung mit will.', 'Example: I am going to sleep late. We are going to visit my grandma. I think it will snow.', 'Beginne mit I am going to …')] },
{ id: 'e4', t: 'Unregelmäßige Verben', lern: [
  'Jedes unregelmäßige Verb hat drei Formen: Grundform, simple past, past participle.',
  'Beispiele: be – was/were – been, do – did – done, know – knew – known.',
  'Lerne sie laut und im Rhythmus, immer alle drei zusammen.',
  'Viele Verben haben Muster: sing – sang – sung, drink – drank – drunk, swim – swam – swum.'], auf: [
  ...[['do', 'did', 'done'], ['know', 'knew', 'known'], ['sing', 'sang', 'sung'], ['drink', 'drank', 'drunk'], ['give', 'gave', 'given'], ['speak', 'spoke', 'spoken'], ['break', 'broke', 'broken']].flatMap(([a, b, c]) => [T(`${a} – ? – ${c}`, [b], 'Gesucht ist das simple past.', `${a} – ${b} – ${c}`), T(`${a} – ${b} – ?`, [c], 'Gesucht ist die dritte Form.', `${a} – ${b} – ${c}`)]),
  C('Was heißt „to buy – bought – bought“?', ['kaufen', 'bringen', 'bauen', 'bleiben'], 'Achtung: bring – brought heißt bringen.', 'buy = kaufen'),
  C('Was heißt „to become“?', ['werden', 'bekommen', 'kommen', 'beginnen'], 'Falscher Freund! Es heißt nicht das, wonach es klingt.', 'become = werden. „bekommen“ heißt get.')] }
]},
{ id: 'musik', name: 'Musik', lang: 'Musik', farbe: 'lila', pakete: [
{ id: 'mu1', t: 'Klassik und Epochen', lern: [
  'Im Alltag nennt man vieles „klassische Musik“: Orchestermusik, alte Musik oder ernste Musik.',
  'In der Fachsprache ist „Klassik“ nur eine Epoche, also ein Zeitabschnitt: ungefähr 1740 bis 1830.',
  'Reihenfolge: Barock (1650–1740), Klassik (1740–1830), Romantik (1830–1890). Die Jahre sind Richtwerte aus dem Unterricht, in Büchern stehen manchmal etwas andere.',
  'Barock: Bach, Händel. Klassik: Haydn, Mozart, Beethoven. Romantik: Schumann, Schubert.',
  'Haydn, Mozart und Beethoven heißen „Wiener Klassiker“, weil sie alle in Wien gelebt haben.'], auf: [
  M('Was meinen viele Leute im Alltag mit „klassischer Musik“?', ['Orchestermusik', 'alte Musik', 'ernste Musik'], ['Techno', 'Hip-Hop'], 'Es sind drei.', 'Umgangssprachlich meint man damit Orchestermusik, alte Musik oder ernste Musik.'),
  C('Was bedeutet „Klassik“ in der Fachsprache?', ['Eine Epoche der Musik', 'Jede Musik mit Geigen', 'Musik ohne Gesang', 'Ein bestimmtes Instrument'], 'Es geht um einen Zeitabschnitt.', 'In der Fachsprache ist die Klassik eine Musikepoche.'),
  C('Was ist eine Epoche?', ['Ein Zeitabschnitt', 'Ein Musikstück', 'Ein Orchester', 'Eine Tonart'], 'Denk an Jahreszahlen.', 'Eine Epoche ist ein größerer Zeitabschnitt mit einem eigenen Stil.'),
  O('Ordne die Epochen von früh nach spät.', ['Barock', 'Klassik', 'Romantik'], 'Bach lebte vor Mozart.', 'Erst Barock, dann Klassik, dann Romantik.'),
  C('Welche Jahre gehören zur Klassik?', ['1740–1830', '1650–1740', '1830–1890', '1900–1950'], 'Beethoven starb 1827, also kurz vor dem Ende.', 'Die Klassik geht ungefähr von 1740 bis 1830.'),
  C('Welche Jahre gehören zum Barock?', ['1650–1740', '1740–1830', '1830–1890'], 'Barock ist die früheste der drei Epochen.', 'Barock: ungefähr 1650 bis 1740.'),
  C('Welche Epoche war ungefähr von 1830 bis 1890?', ['Romantik', 'Klassik', 'Barock'], 'Sie kommt nach der Klassik.', 'Das ist die Romantik.'),
  M('Welche Komponisten gehören zum Barock?', ['Bach', 'Händel'], ['Mozart', 'Schumann', 'Haydn'], 'Es sind zwei.', 'Bach und Händel sind Komponisten des Barock.'),
  M('Welche Komponisten gehören zur Klassik?', ['Mozart', 'Beethoven', 'Haydn'], ['Bach', 'Schumann', 'Händel'], 'Es sind drei, alle lebten in Wien.', 'Haydn, Mozart und Beethoven.'),
  M('Welche Komponisten gehören zur Romantik?', ['Schumann', 'Schubert'], ['Bach', 'Haydn', 'Mozart'], 'Beide Namen beginnen gleich.', 'Schumann und Schubert.'),
  T('J. H. ist ein Wiener Klassiker. Wie heißt er mit Nachnamen?', ['Haydn', 'Joseph Haydn', 'Josef Haydn'], 'Fünf Buchstaben, in der Mitte ein y.', 'J. H. = Joseph Haydn.'),
  T('W. A. M. ist ein Wiener Klassiker. Wie heißt er mit Nachnamen?', ['Mozart', 'Wolfgang Amadeus Mozart'], 'Er war als Wunderkind berühmt.', 'W. A. M. = Wolfgang Amadeus Mozart.'),
  T('L. v. B. ist ein Wiener Klassiker. Wie heißt er mit Nachnamen?', ['Beethoven', 'van Beethoven', 'Ludwig van Beethoven'], 'Achte auf ee und th.', 'L. v. B. = Ludwig van Beethoven.'),
  W('Erkläre den Unterschied: „klassische Musik“ im Alltag und „Klassik“ in der Fachsprache.', 'Im Alltag nennt man oft alle Orchestermusik, alte oder ernste Musik klassisch. In der Fachsprache ist die Klassik nur die Epoche von ungefähr 1740 bis 1830, zum Beispiel mit Haydn, Mozart und Beethoven.', 'Schreib einen Satz zum Alltag und einen zur Epoche.')] },
{ id: 'mu2', t: 'Beethoven: Kindheit und Jugend', lern: [
  'Ludwig van Beethoven wurde 1770 in Bonn geboren. Sein Vater war dort Sänger am Hof und gab ihm schon früh Unterricht in Geige und Klavier.',
  'Der Vater war sehr ehrgeizig. Ludwig sollte ein Wunderkind werden wie Mozart. Beim ersten Konzert machte der Vater ihn auf dem Plakat jünger: angeblich erst sechs.',
  'Der Vater trank immer mehr, konnte nicht mehr gut singen und verlor seine Stellung. Mit vierzehn musste Ludwig für die Familie sorgen.',
  'Sein Klavierlehrer Neefe half ihm, erste Stücke zu verkaufen. Ludwigs erste Stelle war Organist in Bonn.',
  'Nach dem Tod der Mutter zog es ihn nach Wien. Dort gewann er Klavierwettkämpfe, wurde gefeiert und blieb.'], auf: [
  T('In welchem Jahr wurde Beethoven geboren?', ['1770'], 'Es ist eine glatte Zehnerzahl im 18. Jahrhundert.', 'Beethoven wurde 1770 geboren.'),
  C('In welcher Stadt wurde Beethoven geboren?', ['Bonn', 'Wien', 'Berlin', 'Salzburg'], 'Sie liegt am Rhein.', 'Geboren in Bonn, später lebte er in Wien.'),
  C('Welchen Beruf hatte Beethovens Vater?', ['Sänger', 'Organist', 'Arzt', 'Klavierbauer'], 'Er brauchte dafür seine Stimme.', 'Der Vater war Sänger am Hof in Bonn.'),
  M('Welche Instrumente lernte Ludwig bei seinem Vater?', ['Geige', 'Klavier'], ['Trompete', 'Flöte', 'Schlagzeug'], 'Eines hat Saiten und einen Bogen, eines hat Tasten.', 'Geige und Klavier.'),
  C('Welches Wunderkind war das Vorbild für den Vater?', ['Mozart', 'Bach', 'Schumann', 'Händel'], 'Wolfgang Amadeus …', 'Ludwig sollte ein Wunderkind werden wie Mozart.'),
  C('Wie alt war Ludwig angeblich laut Konzertplakat?', ['sechs', 'acht', 'vier', 'zehn'], 'Der Vater machte ihn jünger, als er war.', 'Auf dem Plakat stand sechs, damit es beeindruckender klingt.'),
  C('Warum verlor der Vater seine Stellung?', ['Er trank und konnte nicht mehr gut singen.', 'Er zog nach Wien.', 'Er wurde taub.', 'Er stritt mit Mozart.'], 'Es hat mit seiner Stimme zu tun.', 'Weil er zu viel trank, konnte er nicht mehr gut genug singen.'),
  C('Mit wie viel Jahren musste Ludwig für die Familie sorgen?', ['14', '8', '20', '30'], 'Er war ein Jugendlicher.', 'Mit vierzehn war er für den Unterhalt verantwortlich.'),
  T('Wie hieß Beethovens Klavierlehrer in Bonn?', ['Neefe', 'Christian Gottlob Neefe'], 'N _ _ f e, mit Doppel-e.', 'Sein Lehrer hieß Neefe.'),
  C('Was war Beethovens erste Stellung?', ['Organist', 'Sänger', 'Dirigent', 'Geigenbauer'], 'Das Instrument steht meistens in der Kirche.', 'Er wurde Organist.'),
  C('In welche Stadt zog Beethoven?', ['Wien', 'Paris', 'London', 'Prag'], 'Heute ist sie die Hauptstadt von Österreich.', 'Er ging nach Wien und blieb dort.'),
  C('Was gewann Beethoven in Wien?', ['Klavierwettkämpfe', 'Sportwettkämpfe', 'Gesangspreise', 'Malwettbewerbe'], 'Die Leute waren von seinem Spiel begeistert.', 'Er gewann einige Klavierwettkämpfe und wurde gefeiert.'),
  O('Bringe Beethovens Leben in die richtige Reihenfolge.', ['Geburt in Bonn', 'Erstes Konzert', 'Erste Stelle als Organist', 'Umzug nach Wien'], 'Bonn kommt vor Wien.', 'Geburt, erstes Konzert, Organist, dann Wien.'),
  W('Warum war Beethovens Kindheit schwer? Nenne zwei Gründe.', 'Sein Vater war sehr ehrgeizig und ließ ihn sogar nachts üben. Außerdem trank der Vater und verlor seine Stellung, deshalb musste Ludwig schon mit vierzehn für die Familie sorgen.', 'Denk an das Üben und an das Geld.')] },
{ id: 'mu3', t: 'Beethoven: Leben in Wien', lern: [
  'Beethoven war kein einfacher Mensch: In seiner Wohnung herrschte Unordnung, und er stritt oft mit Haushälterinnen und Nachbarn. In 35 Jahren in Wien zog er etwa sechzig Mal um.',
  'Geheiratet hat er nie, er blieb Junggeselle.',
  'Er hatte oft Kopf- und Magenschmerzen. Mit etwa 30 begann er taub zu werden. Erst hörte er ein Sausen, später nur noch tiefe Töne und Geräusche.',
  'Behandlungen und Hörrohre halfen nicht. Ein Hörrohr ist ein Trichter, den man sich ans Ohr hält. Am Ende konnte er ein Orchester kaum noch hören.',
  'Das Klavierstück „Für Elise“ war vermutlich für eine Therese. Der falsche Name kam wohl von Beethovens unleserlicher Handschrift.',
  'Er starb 1827 mit 56 Jahren. Rund zwanzigtausend Menschen kamen zu seinem Begräbnis.'], auf: [
  C('Wie sah es in Beethovens Wohnung aus?', ['Sehr unordentlich', 'Immer blitzblank', 'Fast leer'], 'Mit den Haushälterinnen gab es oft Streit.', 'Bei ihm herrschte eine furchtbare Unordnung.'),
  C('Wie oft zog Beethoven in Wien ungefähr um?', ['60 Mal', '2 Mal', '10 Mal', '200 Mal'], 'Es war fast zweimal im Jahr, 35 Jahre lang.', 'Etwa sechzig Mal in 35 Jahren.'),
  T('Wie nennt man einen Mann, der nicht verheiratet ist?', ['Junggeselle', 'Junggesellen', 'ein Junggeselle'], 'Jung + …', 'Beethoven blieb zeit seines Lebens Junggeselle.'),
  C('Welche Krankheit war für den Musiker besonders schlimm?', ['Er wurde taub.', 'Er wurde blind.', 'Er verlor seine Stimme.', 'Er brach sich die Hand.'], 'Welchen Sinn braucht man für Musik am meisten?', 'Beethoven begann mit etwa 30 Jahren taub zu werden.'),
  C('Wie alt war er ungefähr, als das Hören schlechter wurde?', ['30', '10', '17', '55'], 'Er lebte schon in Wien.', 'Er war etwa 30 Jahre alt.'),
  C('Was konnte er schließlich nur noch hören?', ['Tiefe Töne und Geräusche', 'Hohe Töne und Gesang', 'Nur das Klavier'], 'Die hohen Töne verschwanden zuerst.', 'Er hörte nur noch tiefe Töne und Geräusche.'),
  C('Was ist ein Hörrohr?', ['Ein Trichter, den man sich ans Ohr hält', 'Ein Blasinstrument', 'Eine Pfeife der Orgel', 'Ein Kopfhörer'], 'Damals gab es noch keine Hörgeräte.', 'Ein Hörrohr sollte den Schall ins Ohr leiten. Beethoven half es nicht.'),
  C('„Viele schmerzhafte Behandlungen und seine ___ konnten ihm nicht helfen.“', ['Hörrohre', 'Junggeselle', 'Handschrift', 'Geräusche'], 'Etwas, das beim Hören helfen soll.', 'Hier passt Hörrohre.'),
  T('Wie heißt das berühmte Klavierstück mit einem Mädchennamen?', ['Für Elise', 'Elise', 'Fuer Elise'], 'Der Name beginnt mit E.', 'Es heißt „Für Elise“.'),
  C('Wie kam es wohl zum falschen Namen „Elise“?', ['Beethovens Schrift war unleserlich.', 'Therese hieß später Elise.', 'Der Drucker mochte den Namen.'], 'Wie hat Beethoven wohl geschrieben?', 'Vermutlich stand dort „Therese“, aber man konnte die Handschrift nicht gut lesen.'),
  T('In welchem Jahr starb Beethoven?', ['1827'], 'Kurz vor 1830, dem Ende der Klassik.', 'Er starb 1827.'),
  C('Beethoven wurde im Dezember 1770 geboren und starb im März 1827. Wie alt wurde er?', ['56', '57', '55', '67'], '1827 − 1770 = 57. Aber hatte er 1827 schon Geburtstag?', 'Sein Geburtstag ist im Dezember. Im März 1827 war er deshalb noch 56.'),
  M('Was stimmt über Beethoven?', ['Er war nie verheiratet.', 'Er war schon zu Lebzeiten berühmt.', 'Er hatte oft Streit.'], ['Er wohnte immer im selben Haus.', 'Er hatte eine sehr schöne Schrift.'], 'Drei Aussagen stimmen.', 'Er war berühmt, unverheiratet und stritt oft.'),
  W('Beschreibe, wie sich Beethovens Hören verändert hat.', 'Mit etwa 30 Jahren begann es mit einem Sausen in den Ohren, dann kam ein ständiges Pochen. Später hörte er nur noch tiefe Töne und Geräusche. Am Ende konnte er ein Orchester kaum noch hören.', 'Erst …, dann …, am Ende …')] },
{ id: 'mu4', t: 'Was ist eine Sinfonie?', lern: [
  'Das Wort „Symphonie“ kommt aus dem Griechischen und bedeutet Harmonie oder Übereinstimmung. Man darf Sinfonie oder Symphonie schreiben.',
  'Eine Sinfonie ist ein Orchesterstück mit festem Aufbau. Meist hat sie vier große Teile, die Sätze.',
  '1. Satz: meist lebhaft und flott, hier wird das Thema vorgestellt. 2. Satz: meist langsam, oft wie ein Lied. 3. Satz: wie ein Tanz, er heißt oft Menuett oder Scherzo. 4. Satz: das Finale, meist schnell und energisch.',
  'Das Thema ist die wichtigste Melodie. Das berühmte „Ta-ta-ta-taaah“ eröffnet Beethovens fünfte Sinfonie.',
  'Beethoven schrieb neun Sinfonien. An einer Sinfonie arbeiteten Komponisten oft über ein Jahr. In einem großen Orchester können über 100 Musiker spielen.'], auf: [
  C('Was bedeutet das Wort „Symphonie“?', ['Harmonie, Übereinstimmung', 'Lautstärke, Lärm', 'Wettkampf', 'Tanz'], 'Alles passt zusammen.', 'Es kommt aus dem Griechischen und bedeutet Harmonie oder Übereinstimmung.'),
  C('Wer spielt eine Sinfonie?', ['Ein Orchester', 'Ein einzelnes Klavier', 'Eine Rockband', 'Nur ein Chor'], 'Es sind viele Musiker.', 'Eine Sinfonie ist ein Orchesterstück.'),
  T('Wie nennt man die vier großen Teile einer Sinfonie?', ['Sätze', 'Satz', 'die Sätze', 'Saetze'], 'Das Wort kennst du auch aus dem Deutschunterricht.', 'Die Teile heißen Sätze.'),
  C('Was ist in der Musik ein „Thema“?', ['Die wichtigste Melodie', 'Der Titel des Stücks', 'Das lauteste Instrument', 'Die Pause zwischen zwei Teilen'], 'Man kann es mitsummen.', 'Das Thema ist die wichtigste Melodie eines Stücks.'),
  C('Was passiert im ersten Satz?', ['Das Thema wird vorgestellt und verarbeitet.', 'Das Orchester stimmt die Instrumente.', 'Alle spielen sehr leise und langsam.'], 'Am Anfang lernt man die Melodie kennen.', 'Im ersten Satz wird das Thema eingeführt und verarbeitet.'),
  C('Zu welcher Sinfonie gehört „Ta-ta-ta-taaah“?', ['Beethovens fünfte', 'Beethovens neunte', 'Mozarts erste', 'Haydns letzte'], 'So viele Finger hat eine Hand.', 'So beginnt Beethovens fünfte Sinfonie.'),
  C('Wie ist der erste Satz meistens?', ['Lebhaft und flott', 'Langsam und traurig', 'Ganz ohne Melodie'], 'Er soll das Publikum gleich mitnehmen.', 'Der erste Satz ist meist lebhaft und flott.'),
  C('Wie wird der zweite Satz meistens gespielt?', ['Langsam', 'Sehr schnell', 'Als Marsch'], 'Er ist das Gegenteil vom ersten.', 'Der zweite Satz ist meist langsam, die Melodien sind oft liedhaft.'),
  M('Wie heißt der dritte Satz oft?', ['Menuett', 'Scherzo'], ['Finale', 'Thema', 'Solo'], 'Es sind zwei. Eines ist ein alter Tanz.', 'Er ähnelt einem Tanz und heißt Menuett oder Scherzo.'),
  T('Wie heißt der vierte Satz?', ['Finale', 'das Finale'], 'So nennt man auch das letzte Spiel im Turnier.', 'Der vierte Satz ist das Finale.'),
  C('Wie klingt das Finale meistens?', ['Schnell und energisch', 'Leise und müde', 'Langsam wie ein Schlaflied'], 'Zum Schluss gibt noch einmal das ganze Orchester alles.', 'Es wird oft schnell und energisch gespielt.'),
  O('Ordne die vier Sätze.', ['lebhaft, stellt das Thema vor', 'langsam und liedhaft', 'wie ein Tanz', 'Finale'], 'Der Tanz ist der dritte.', 'Lebhaft, langsam, Tanz, Finale.'),
  C('Wie lange arbeitete ein Komponist oft an einer Sinfonie?', ['Über ein Jahr', 'Einen Tag', 'Eine Woche'], 'Es war sehr viel Arbeit.', 'Nicht selten dauerte es über ein Jahr.'),
  C('Wie viele Musiker können in einem großen Orchester spielen?', ['Über 100', 'Genau 10', 'Höchstens 25'], 'Es sind mehr als drei Schulklassen.', 'Es können über 100 sein.'),
  T('Wie viele Sinfonien hat Beethoven geschrieben? (Zahl)', ['9', 'neun'], 'Die letzte enthält die „Ode an die Freude“.', 'Beethoven schrieb neun Sinfonien.'),
  W('Beschreibe den Aufbau einer Sinfonie in vier kurzen Sätzen.', 'Der erste Satz ist lebhaft und stellt das Thema vor. Der zweite Satz ist meist langsam. Der dritte Satz ähnelt einem Tanz und heißt oft Menuett oder Scherzo. Der vierte Satz ist das schnelle Finale.', 'Schreib zu jedem Satz: Wie klingt er?')] },
{ id: 'mu5', t: 'Ode an die Freude: Noten', bild: 'ode', lern: [
  'Die „Ode an die Freude“ gehört zu Beethovens neunter Sinfonie. Die Melodie braucht am Anfang nur fünf Töne: c, d, e, f, g.',
  'So liegen die Töne: c auf einer eigenen kleinen Linie unter den fünf Linien, d direkt unter der untersten Linie, e auf der untersten Linie, f im ersten Zwischenraum, g auf der zweiten Linie.',
  'Jeder Schritt nach oben geht abwechselnd: Linie, Zwischenraum, Linie.',
  'Notenwerte: Viertel = 1 Schlag, Achtel = ein halber Schlag, Halbe = 2 Schläge. Ein Punkt verlängert die Note um die Hälfte, eine punktierte Viertel dauert also 1,5 Schläge.',
  'Die Takte 1–3 und 5–7 bestehen nur aus Vierteln. Die Takte 4 und 8: punktierte Viertel, Achtel, Halbe.'], auf: [
  C('Zu welcher Sinfonie gehört die „Ode an die Freude“?', ['Zur neunten', 'Zur fünften', 'Zur ersten'], 'Es ist Beethovens letzte.', 'Sie gehört zu Beethovens neunter Sinfonie.'),
  ...[['e4', 'e', 'Sie liegt auf der untersten Linie.'], ['g4', 'g', 'Sie liegt auf der zweiten Linie von unten.'], ['c4', 'c', 'Sie hat eine eigene kleine Linie.'], ['f4', 'f', 'Sie liegt im untersten Zwischenraum.'], ['d4', 'd', 'Sie hängt direkt unter der untersten Linie.']].map(([n, a, h]) => C('Wie heißt diese Note?', [a, ...['c', 'd', 'e', 'f', 'g'].filter(x => x !== a)], h, `Das ist ein ${a}. ${h}`, { pic: 'noten', n })),
  C('Welche Töne stehen in diesem Takt?', ['e e f g', 'e e g f', 'c c d e', 'd d e f'], 'Fang bei der untersten Linie an.', 'Das ist Takt 1: e e f g.', { pic: 'noten', n: 'e4 e4 f4 g4' }),
  C('Welche Töne stehen in diesem Takt?', ['g f e d', 'd e f g', 'g f d c', 'f e d c'], 'Die Melodie geht Schritt für Schritt nach unten.', 'Das ist Takt 2: g f e d.', { pic: 'noten', n: 'g4 f4 e4 d4' }),
  T('Takt 3: Schreibe die vier Töne mit Leerzeichen.', ['c c d e', 'ccde', 'c-c-d-e', 'c, c, d, e', 'c,c,d,e'], 'Zweimal der tiefste Ton, dann aufwärts bis e.', 'Takt 3: c c d e.'),
  O('Setze die erste Zeile zusammen (Takt 1 bis 4).', ['e e f g', 'g f e d', 'c c d e', 'e d d'], 'Erst hoch zum g, dann runter zum c, dann wieder hoch.', 'e e f g | g f e d | c c d e | e d d'),
  C('Worin unterscheiden sich Takt 4 und Takt 8?', ['Takt 4 ist e d d, Takt 8 ist d c c.', 'Takt 8 ist lauter.', 'Takt 4 hat nur Viertel.', 'Es gibt keinen Unterschied.'], 'Die zweite Zeile endet auf dem tiefsten Ton.', 'Takt 4: e d d. Takt 8: d c c. Alle anderen Takte sind in beiden Zeilen gleich.'),
  C('Wie viele Schläge dauert eine punktierte Viertel?', ['1,5', '1', '2', '0,5'], 'Eine Viertel plus die Hälfte davon.', '1 + 0,5 = 1,5 Schläge.'),
  C('Welche Note ist das?', ['Halbe Note', 'Viertelnote', 'Achtelnote', 'Ganze Note'], 'Der Kopf ist nicht ausgemalt, aber sie hat einen Hals.', 'Ein leerer Kopf mit Hals ist eine Halbe, sie dauert 2 Schläge.', { pic: 'noten', n: 'g2' }),
  C('Welche Note ist das?', ['Achtelnote', 'Viertelnote', 'Halbe Note'], 'Achte auf das Fähnchen am Hals.', 'Ein ausgemalter Kopf mit Fähnchen ist eine Achtel.', { pic: 'noten', n: 'e8' }),
  O('Ordne die Notenwerte in Takt 4.', ['punktierte Viertel', 'Achtel', 'Halbe'], 'Die längste Note kommt zum Schluss.', 'Punktierte Viertel, Achtel, Halbe: 1,5 + 0,5 + 2 = 4 Schläge.'),
  W('Schreibe die zweite Zeile (Takt 5 bis 8) mit Notennamen auf und sage, wie sie endet.', 'e e f g | g f e d | c c d e | d c c. Sie endet auf c.', 'Sie beginnt wie die erste Zeile. Nur der letzte Takt ist anders.')] }
]}
];

const BELOHNUNGEN = [
  { id: 'acai', n: 'Acai Bowl', p: 100 }, { id: 'spiel', n: 'Spiel fürs Tablet', p: 150 },
  { id: 'funko', n: 'Harry Potter Funko', p: 250 }, { id: 'kleid', n: 'Kleidung', p: 400 },
  { id: 'schuhe', n: 'Schuhe', p: 800 }, { id: 'insta', n: 'Teen-Insta-Account', p: 0 },
  { id: 'ohr', n: 'Ohrpiercing', p: 0 }];

const KLIMA = {
  berlin: { n: 'Berlin', t: [1, 2, 5, 10, 14, 18, 20, 19, 15, 10, 5, 2], r: [45, 35, 40, 35, 55, 60, 65, 60, 45, 40, 45, 50] },
  rom: { n: 'Rom', t: [8, 9, 11, 13, 18, 22, 25, 25, 21, 17, 12, 9], r: [70, 75, 65, 65, 50, 35, 20, 35, 75, 100, 115, 90] } };
if (typeof module !== 'undefined') module.exports = { FAECHER, BELOHNUNGEN, KLIMA };
