import { sessions } from './sessions.js'
import type { Session, Scene, HtmlString } from '../types'

/**
 * English session text data.
 *
 * This file contains all translatable text fields (title, summary, scenes).
 * The non-text fields (id, sessionNumber, date, tags, npcIds) are stored in sessions.ts.
 *
 * HTML support
 * ------------
 * All translatable text fields on a `Session` / `Scene` (i.e. `summary`,
 * `scenes[].prose`, `scenes[].pullQuote.text`, `scenes[].highlightBox.title`,
 * `scenes[].highlightBox.content`, `scenes[].highlightBox.items`) are typed
 * as `HtmlString`. They may therefore contain a small, safe subset of HTML
 * (e.g. `<br>`, `<em>`, `<strong>`, `<ul>` / `<li>`) which the renderer
 * consumes via `dangerouslySetInnerHTML` so the tags take effect.
 *
 * Plain text still works the same as before — only when a tag is present
 * will the renderer honour it.
 *
 * String quoting convention
 * -------------------------
 * Prose blocks (`prose` arrays, `summary`, `highlightBox.content`, etc.) use
 * backtick template literals. This keeps prose readable, avoids escaping
 * apostrophes inside character dialogue, and lets a paragraph span multiple
 * editor lines if it ever needs to. Short identifiers (`label`, `phase`,
 * `title`) use single quotes — backticks there would be noise.
 */
export interface SessionText {
  id: string
  title: string
  summary: HtmlString
  scenes?: Scene[]
}

export const sessionsEn: SessionText[] = [
  {
    id: 'session-01',
    title: 'Summer in Full Bloom',
    summary: `A mysterious murder of a chambermaid on St. James Street. A vampire lurking in the Limehouse district. And the enigmatic Theodora Brathwaite, who ensnares all of London in her web. The Hunters from Hargrave House must face these threats while grappling with their own demons and secrets from the past.`,
    scenes: [
      {
        label: 'Prologue',
        phase: 'Dawn',
        prose: [
          `In 1871, in London. A monumental city, rich, crowded, and dirty. At the heart of Belgrave Square, in a neogothic residence called Hargrave, a peaceful Saturday morning was shattered by a whirlwind of extraordinary events, drawing its eccentric residents into a web of mysteries and dangers.`,
        ],
      },
      {
        label: 'The Beginning of the Day at Hargrave House',
        phase: 'Day',
        prose: [
          `Lord Richard, a man in his mature thirties, with over a decade of African expeditions behind him, devoted himself to writing memoirs and sketching maps. Ludwig, still claiming to merely renting a room in the attic, has long became a full member of Hargrave House, was writing another of his monthly, fabricated letters to his mother in Pomerania, describing fictitious medical studies at the Royal College of Surgeons on Sloane Square.`,
          `Meanwhile, Singh, returning from the market with groceries, picked up a copy of the "Illustrated Police News" thrown by a newsboy and placed it on the foyer side table. At that same moment, George, the spirit of a long-dead Hunter materialized, amid smoke and fire. Seeing his arrival, everyone understood that something important had happened. George, feeling a strange connection to one of the articles, pointed to the third page. The tabloid reported the death of a young chambermaid, Ginny Hess, found dead "of fright" at her employers' home on St. James Street. Scotland Yard deemed it death from natural causes, but the article suggested a haunting. George's attention was drawn to a fragment describing a piece of scorched Bible found in Ginny's clenched hand. The Hunters decided to investigate the case and find a way to send the spirit to the afterlife.`,
        ],
      },
      {
        label: 'Investigation on St. James Street',
        phase: 'Day',
        prose: [
          `Lord Dick and Ludwig went to 18 St. James Street. On site, they were greeted by the cook, Irma Thicket, whom simultaneously tried to calm the dog Pythagoras. To everyone's surprise, Ludwig instantly bonded with the animal and calmed it with just a glance. At the same time, the young medium noticed torn wallpaper and a series of numbers written on the wall near the entrance door.`,
          `Meanwhile, Singh went to the city archives to check the building's history. He learned that the house belonged to the Beale family (Harold, an accountant, his wife Alice, and children: Roger and Mary Alice) only recently. The Beales acquired the property at a very bargain price, and the previous family sold it when a marital scandal occurred. Singh also discovered that the entire row of townhouses on St. James Street, except number 18, belonged to the mysterious Theodora Brathwaite.`,
          `Lord Richard and Ludwig were shown into the sitting room by the cook, Irma. There Lord Richard noticed 7-8 year old Roger Beale. The boy, to everyone's amazement (and amusement), shouted: "You're here to see the bloody ghost?!" For three pence, Roger offered to show them where the ghost was. He led Lord Richard to the staircase, toward the kitchen, saying the ghost was most often there. He pointed to a stain on the wall, calling it "ectoplasm." Lord Richard, to his disappointment, stated it was just a regular water stain.`,
          `Soon Alice Beale appeared with little Mary Alice in her arms. She told them that Ginny Hess was her daughter's nanny and was found dead in the children's room, next to the crib. Ludwig went with Alice to the children's room in the attic. There, while Alice was putting Mary Alice down for sleep, Ludwig, using a blood ritual, tried to see the circumstances of Ginny's death. He experienced a fleeting flash, seeing Ginny and Mary Alice arguing in the room in an unknown language—the same one that Ludwig had unconsciously hummed earlier in a lullaby.`,
          `George, in the meantime, made an astral journey to 18 St. James Street. It wasn't easy to find the house, fortunately the presence of the other Hunters helped him navigate through the astral field. The entrance to Mary-Alice's room was guarded by strangely sealed, spiritual doors. To his frustration, just as he managed to force them open, he felt some force pulling him back to Hargrave House. When he woke up in the house, he saw a black carriage with a blue coat of arms painted on the door. Inside sat a black woman who... was looking straight at him!`,
        ],
      },
      {
        label: 'The Conservatory at Hargrave House',
        phase: 'Night',
        prose: [
          `The conservatory at Hargrave House had in the past witnessed horrific crimes committed by one of the former Hunters, Roger "the Marauder." Roger lured his victims into the orangery, drugged them with poisonous flowers he cultivated there, then performed ritual murders on them, cutting out the tongue and eyes of the still-living victim while intoning blasphemous psalms.`,
        ],
        highlightBox: {
          variant: 'clue',
          title: 'Roger the Reaver move',
          content: `The first time you murder a Side Character in the Conservatory in the manner of Roger the Reaver, clear all your Conditions, including Conditions that can't be cleared in the normal ways, and then mark the first box below. Hereafter, whenever you murder someone in cold blood, mark the next box.`,
          items: [
            `Increase your Sensitivity by 2 (max 3) as your mind opens up to the infinite possibilities of the universe, and then take the Condition: I Am. This Condition can never be cleared`,
            `Increase your Reason by 2 (max 3) as your mind becomes a perfect grid for organizing and tracking your prey, and then take the Condition: Roger. This Condition can never be cleared.`,
            `Increase your Vitality by 2 (max 3) as the power of the Reaver courses through you. Describe how your body outwardly manifests this change, and then take the Condition: The Reaver. This Condition can never be cleared.`,
          ],
        },
      },
      {
        label: 'George\'s Night Investigation',
        phase: 'Night',
        prose: [
          `George did not idle at night while the other Hunters slept. He went to the Beale residence again. The journey nearly cost him his life (again), as it turned out the house was haunted by not one, but a whole gang of spirits! He drove them away, however, and was able to investigate every nook and cranny of the house undisturbed. In Mary-Alice's room, he saw a strange glow emanating from one window. When he looked through it, he saw not a panorama of London, but a country house standing on a hill, engulfed in flames!`,
        ],
      },
      {
        label: 'New Threat — Vampires and Opium Trade',
        phase: 'Day',
        prose: [
          `The next day Singh, while shopping at the market, met Jenny Johnson (Chen Bao), the leader of the local Chinese diaspora and owner of an opium den. Jenny asked for help: three bodies had been found in the area, completely drained of blood, pointing to supernatural forces. The victims were a male prostitute "Soft Jimmy," a young mother Charla Bell, and a Chinese sailor.`,
          `Singh, Ludwig and George (still in astral form) went to the opium den in Limehouse. Ludwig stayed on the ground floor, and Singh and George went to the basement where Jenny kept the bodies. Pale, desiccated, with unusual slash wounds instead of typical vampire bites. On the basis of the wounds, the Hunters concluded that they were dealing with a vampire with a child's body—whether it is a young or old vampire remains to be determined. Moreover, all victims were missing both fangs and one incisor. George, examining Jimmy's spirit, discovered that his last emotion was "insincere shame" related to mocking an older client with erection problems. Singh also found in the basement accounting books which, though disguised as sales of food and other products, actually documented opium trade. Many large orders were marked with the initials "th," pointing to Theodora Brathwaite!`,
          `In the main hall of the opium den, a mysterious man in a sun mask addressed Ludwig, who apparently knew more about the medium than he should. Ludwig reflexively reached for the stranger's mask but stopped at the last moment—he felt that removing it would be extremely dangerous. The man did not seem upset—he apologized to Ludwig and said (evidently lying) that he must remain incognito because he is a member of the royal family. However, he pointed George to Ruddy Katherine, Jimmy's partner.`,
          `Katherine, with tears in her eyes, told Ludwig that she was the one who found Jimmy's body. She mentioned that as she approached him, she saw a "spiral of blood" hanging in the air above his body. When she pointed to the exact place where the spiral was, a heavy drop of blood fell onto her palm. Ludwig felt another one on his cheek. When he looked up, he saw a small shadow that climbed up the roof beams and fled into the darkness! Ludwig decided to perform a ritual, marking the entrances with blood symbols to forbid the vampire entry to the building.`,
          `In the meantime, George, having persuaded Singh, got him to use the services of one of the local prostitutes. Singh hired Fat Berta and (un)aware that his master's spirit was watching the whole event, went with her to a back room. The prostitute told the Sikh that on the day of Jimmy's death, a strange boy knocked on the opium den door. He claimed to be a courier with a message for one of the guests and asked if he could come in. Berta let him in, but was surprised by the boy's unusual accent.`,
        ],
      },
      {
        label: 'A Nosy Neighbor from No. 17 St. James',
        phase: 'Day',
        prose: [
          `During this time, Lord Dick went again to the Beale residence—he decided to buy their dog from Harold. Before he could enter, Mrs. Constance Head, the Beales' neighbor, accosted him on the sidewalk. She said she was not entirely happy with the new neighborhood because the Beales did not come from any respectable family and were significantly less wealthy than the rest of the street's residents, and this poorly affected the area's perception. Lord Richard began questioning the woman about the previous owners—just as she was about to tell them, her voice suddenly stuck in her throat and she fell dead to the ground!`,
          `When the police arrived and the old woman's body was taken to the morgue, Richard went to Harold—the man was surprised by the offer to sell the family dog, but the lord never even assumed his offer might be rejected. Having settled one matter, he decided to check, in passing, what Harold knew about the previous owners. Unfortunately, the Beales did not know them directly, Harold works for a client of the former owner. Meanwhile, Lord Dick noticed very strange entries in Mr. Beale's books such as "dream catchers," "gifts for pigs," or "thought castings." The man seemed completely unaware of these entries.`,
        ],
      },
      {
        label: 'Epilogue',
        phase: 'Dusk',
        prose: [
          `In the background of all these events, Theodora Brahway, a figure already noticed by George in a carriage before Hargrave House, was in her residence outside London. A black woman, in her fifties, with a sapphire on her throat, was studying a map of London on which pins shaped like daggers marked various places, including Hargrave House. Theodora finished her rum, approached the map, and with her knee drove a pin into the very center of Buckingham Palace, revealing her ultimate goal. The Hunters must learn how the Mistress of Crime intends to destroy the Crown and stop her at all costs!`,
        ],
      },
    ],
  },
  {
    id: 'session-02',
    title: 'Ghosts, Vampires and Seafolk',
    summary: `Hargrave House frees the poor soul haunting the St. James street. They learn that Limehouse Lurker is an ancient vampire trapped in child's body. New dangers lurk just below the surface of Thames.`,
    scenes: [
      {
        label: 'The Story of the Ghost',
        phase: 'Dusk',
        prose: [
          `The Hunters found themselves at dusk, contemplating the the haunting at 18 St. James Street. George, outlined the prevailing theory: a 200-year-old crime involving an illegitimate child of Mr. Winterbottom, who was due to enter an arranged marriage. This child, born to a servant, was subsequently strangled and paid for ("pig gifts") by a cook. The retribution came, when the house burned with all the residents within. Now all the souls are trapped in-between the worlds, until the murdered child can tell its story to a living soul. Unfortunately, only those atuned to the occult, are wise enough to understand the child, and strong enough to survive the telling of such terrible story.`,
        ],
      },
      {
        label: 'Exorcism of the St. James Street Ghost',
        phase: 'Night',
        prose: [
          `The group decides to attempt to banish the spirit immediately. Singh prepares protective sigils at the attic, under Ludwig's supervision, while George prepares to listen to the mournful tale. When the child starts speaking, other ghosts assail the Hunters, but the magical circle holds. When the last words of the tale are spoken, the ghosts of St. James Street are pulled from Earth - and George is pulled with them! Fortunately, the spectral Hunter manages to untangle his consciousness from the ghost vortex and comes back.`,
        ],
      },
      {
        label: 'Dog & Whistle',
        phase: 'Night',
        prose: [
          `Lord Richard ventured to the "Dog & Whistle" pub - where the second victim of Limehouse Lurker was found. The victim was a chinese sailor, Zhao Donghai, and Lord Richard hoped to find his crewmates there. Unfortunately, he only met an old, local drunkard, Elma Thorpe. For a drink, she pointed the side-alley when Zhao's body was found and claimed that she heard "small, childlike voices" discouraging her from drinking coming from there late at nights.`,
          `When investigating  the crime scene, Lord Bellows  was confronted by a street gang of street urchins, not happy that someone's interfering with Lurker. He courageously fought them off with his cane, aided by Pitagoras.  `,
        ],
      },
      {
        label: 'Ilustrated Police News',
        phase: 'Day',
        prose: [
          `News soon broke in the "Illustrated Police Stories" that the house on St. James Street is no longer haunted, thanks to the Hargrave House. Still, the Beale family is moving out, as Theodora Breathwaite had acquired the property, completing her collection of houses on the street.`,
          `A couple of days later, a journalist from the same newspaper visits Hargrave Hunters. Impressed by their work on St. James Street, he wants to sell them a bit of news, before they are published - hoping for an exlcusive story, when the Hunters find more. As the story goes, a "fish monster" or "merman" prowls the grounds of Cremorne Gardens, luring people with a siren song. Allegedly, Simon Piemon and Beluah Trum, a young couple, were recent victims of its attack.`,
        ],
      },
      {
        label: 'Tea Clipper and Chinese Sailor',
        phase: 'Day',
        prose: [
          `Lord Dick decides to find the chinese sailors at the docks. He identifies the clipper that Zhao worked on and contacts Lin, a friend of the deceased sailor. Together they return to the alleys behind "Dog & Whistle" trying to reconstruct the events of the fatal night. Lin explained that the last time he saw Zao, he had chased some "rascals" into the alley. Lin was to drunk to follow suit, but guided Richard to the spot. When they stepped in the gloomy dark of the back alley, Lin was suddenly lifted into the air, by some unseen force. With great effort, Lord Bellows was able to pull the man back into the sunlight, where the mysterious force let go. The chinese sailor run bak to his ship, promising never to return to London.`,
        ],
      },
      {
        label: 'To the Opium Den again',
        phase: 'Day',
        prose: [
          `Ludwig decided to drop by Jen's opium den and ensure that his wards were still in place. There he met the mysterious man in the sun mask again. Drawn by curiosity he joined him in the private alcove and soon started hallucinating from the air filled with opium smoke. When he came to his senses, he found himself in a posh smoking room - decorated fully in saphire-blue.carpets, furnitures, floral wallpapers and curtains - all in blue. Hanging on the walls, were the weird paintings of sun (or suns) shining above strange worlds, that did not resemble Earth. Panicked he dashed out of the nearest door, and landed back in the alcove with the Man in the Sun Mask. He hastily made his goodbyes and decided to spend some time under "normal" sun. `,
        ],
      },
      {
        label: 'Afternoon in Cremorne Gardens',
        phase: 'Day',
        prose: [
          `Singh revealed a personal connection to the park's owner, Thomas Simpson. He once worked for the proprietor as one of the house staff, only to be falsely accused of theft by Simpson's daughter, Abigail. As such, he was not keen to visit the Gardens. Instead, he arranged a meeting with the victim, Beulah Thrum. The young woman was still shaken by the ordeal, but it seemed she was mostly worried for the well-being of her fiancé, as he was almost "scared to death" by the monster. To aid the investigation, she gave Singh the coat that she had been wearing that night, ripped by the creature's claws.`,
          `In one of the pockets, the inquisitive Sikh found an unopened letter. Beulah must have forgotten about it with all the commotion. Inside was a short message written by an unknown person, indicating that Abigail Simpson was attempting to steal her lover, Simon!`,
          `Ludwig, undistracted by the numerous attractions of Cremorne Gardens, went straight to the promenade along the riverbank. There, he performed one of his blood rituals, letting his blood flow into the water as he tried to peer into the past. The current of the Thames was stronger than the young medium had anticipated. The world around him slipped out of focus. The visitors to the park, past and present alike, blurred into a flowing stream of indistinguishable shapes. The only constant, the only unchanging thing in the world, was the pair of cold eyes peering from beneath the promenade. And to his dread, Ludwig felt a profound connection to them.`,
          `A couple hundred yards away, Lord Richard was investigating the other part of Cremorne Gardens. He was walking Pitagoras on a leash through the park's alley, when his dog suddenly got entangled with an exceptionally yappy poodle, and its even yappier owner. The rescue came from an unexpected direction—Theodora Brathwaite unleashed Pitagoras, stating that "true hounds should never be leashed," and then scooped up the Lord before the owner of the poodle could say a word. Walking arm in arm, the Mastermind thanked Hargrave House for cleaning up St. James Street so she could patrol it, but also raised a concern about keeping a ghost (George) within the house's walls. A chill ran down Lord Bellow's spine, despite the warm summer afternoon.`,
        ],
      },
      {
        label: 'Unwelcome visitor at Hargrave House',
        phase: 'Night',
        prose: [
          `Tired by the investigations, hunters retreated to Hargrave House to rest. The George remained vigilant, as his need of sleep disappeared along his physical body. When drifting through the corridors (aimlessly for sure), he happened to notice (by complete accident) that the door to Ludwig's bedroom were slightly ajar. He peeked in (driven by the sense of duty) and noticed that the Limehouse Lurker sat on the young medium chest! With his supernatural senses, vampire noticed the ghost and in an instant transformed into a black cloud of smoke and disapeared behind the open window into the night.`,
          `George roused Ludwig up - fortunately the boy was fine, but one of his books treating about ancient cultures was stolen!`,
        ],
      },
    ],
  },
  {
    id: 'session-03',
    title: 'Hunt for the Lurker',
    summary: `The Hunters close in on the Limehouse Lurker — but a new horror stalks London's streets, and the dream of a sapphire-throated goddess will not let them sleep.`,
    scenes: [
      {
        label: 'A New Day at Hargrave House',
        phase: 'Dawn',
        prose: [
          `The day began calmly and brightly, without any sudden events. Singh, a medium-height, dark-skinned Indian man with a turban and a thick beard, had been bustling around the Hargrave residence for quite some time, polishing objects in the room of George's ghost. George, once a jovial and boisterous man in a curled wig, now haunts Hargrave House as a ghost with a burned, terrifying face.`,
          `At the same time, Lord Richard, the epitome of a British gentleman with a pith helmet and a moustache, was eating a traditional English breakfast – beans on toast, sharing a sausage with his dog Pythagoras.`,
          `Meanwhile, Ludwig, pale and gaunt like a student, awoke upstairs, tangled in the bedclothes and surrounded by clots of blood. He vomited into the washbasin and went downstairs.`,
          `Ludwig summed up the current tasks: finding the lair of the child vampire and determining whether the fish-man really exists. Lord Richard mentioned his encounter with a vampire at the docks, believing that its lair was there. Singh reminded them of the third victim near the orphanage. They decided to split up.`,
        ],
      },
      {
        label: 'Limehouse Orphanage',
        phase: 'Day',
        prose: [
          `Lord Richard and Ludwig went to the orphanage in Limehouse. There they were taken to Director Chesterfield, a modest and stressed man who gratefully accepted a donation from Lord Richard. Ludwig, taking advantage of the director's distraction, looked through the student records and discovered that Chesterfield himself had been a resident of the orphanage, and also found an entry concerning Elmy Thorpe from 30 years ago.`,
          `Lord Richard asked about the body found behind the orphanage. The director confirmed that it was Charla Bell, found a week or two earlier, describing it as a "tragic accident." He said that the students had found the body. Lord Richard offered additional money to speak with the children, fearing that a vampire might be involved.`,
          `Chesterfield led them to three boys – Tom, John, and Jimmy – who were supposed to show them where the body had been found, then quickly left. The boys, clearly unfriendly, led the Hunters through a series of alleys and cellars. Suddenly, one of them pulled Ludwig aside, leaving Lord Richard alone in a narrow alley. It turned out to be a trap: the boys threw bricks from the roof, and Lord Richard was struck in the head, suffering a concussion.`,
          `Ludwig returned for his companion and, using blood magic, made an impossible leap onto the roof, catching one of the boys. The boy, tears in his eyes, explained that Charla Bell had been drained of her blood and that the "Limehouse Horror" (a vampire) had promised them protection and power in exchange for their service. The children also said that the vampire would have dealt with the Hunters himself by now if not for the sewer reconstruction, which had temporarily cut him off from the orphanage. Ludwig drove the street urchins away, then called a carriage for himself and his wounded companion, and they returned to Hargrave House.`,
        ],
      },
      {
        label: 'Meat Pies and a Disembodied Investigation',
        phase: 'Day',
        prose: [
          `Singh went to Cremorne Gardens. He stopped at the "Figg's Pigs" stall, which offered beautifully fragrant pork pies. The proprietor, Titus Figg, humming under his breath, served him and another gentleman beside him two portions of the still-hot pastry. After a few bites, both men realized that there was human flesh in the pastry! The stranger turned out to be a Scotland Yard detective, and when he showed his badge, Titus began to flee. The detective vaulted over the counter in a single leap, Singh followed, and they caught Mr. Figg in the back room, where Singh discovered with horror a human torso hanging from butcher's hooks. Titus Figg was arrested, but the rest of his family escaped. The Hunters must find the murderous cannibals before they attack again!`,
          `George continued his investigation into the Cremorne fish-man, following the owner of the park, Thomas Simpson. He followed him to a tent where Greco, the "seeing boy," performed. Greco turned out to be a genuine medium and sensed the presence of the ghost. He advised him to go to the old dock buildings, where he would meet a one-eyed man who shared his goal. George and Singh found the one-eyed fisherman, and the Fisherman confirmed that he had seen the beast haunting Cremorne Gardens. He described the Fish-Man as a three-metre-tall, scaly, slimy creature with claws and the smell of the sea. The Indian made a bet with him over who would capture the fish-man. They arranged to meet in Cremorne Gardens at night to corner it, and the fisherman gave Singh a key to the eastern gate.`,
        ],
      },
      {
        label: 'Hunt, Hunt, Hunt',
        phase: 'Dusk',
        prose: [
          `In the evening, Sir Anthony Wood, a friend of Lord Richard and a member of the prestigious Royal Society of Explorers, arrived at Hargrave House. When he heard what the Hunters were currently investigating, he recalled an Arthurian legend about Triton, who seduced and drowned a lady, for which he was cursed and imprisoned in a tree. He also gave Lord Richard whale bones carved with images of tritons – supposedly very popular among local sailors.`,
          `The Hunters gathered to discuss their plan of action. Singh and George would meet Abel to hunt the fish-man together, Ludwig would try to lure out the vampire by roaming the streets of London and using his connection with the Darkness, while Lord Richard would search for the vampire's lair itself.`,
        ],
      },
      {
        label: 'An Unexpected Encounter',
        phase: 'Night',
        prose: [
          `Ludwig went for a long walk through dark London, bleeding and deliberately tempting fate. His attention was drawn to a beggar woman who held out her hand in supplication. When Ludwig offered her his bloodied hand, to his horror, the woman grabbed it and licked it! She turned out to be Hortensia Figg, Titus's wife. She was tall and thin, and her left arm ended in a stump just below the elbow. She expressed concern for her children and gave Ludwig, in exchange for his "gift," an old book of children's rhymes – in which someone had carefully crossed out every mention of birds.`,
          `At the same time, Ludwig realized that Fate had played a trick on him – it had placed a horror in his path, but not the one he had expected! This meant that Lord Richard was in mortal danger!`,
        ],
      },
      {
        label: 'The End of the Limehouse Horror',
        phase: 'Night',
        prose: [
          `Analyzing all the clues, the Hunters concluded that the vampire had three lairs – beneath the places where the bodies had been found. Because of the sewer reconstruction, it could not move freely between them, and the strange blood spirals they had seen were a sign that it was nearby. Lord Richard decided that he would catch the beast that night. He went to the cellar of the Dog & Whistle tavern and was pleased to notice a "blood spiral" above a trapdoor in the floor. He entered the darkness with his trusty elephant gun. Unfortunately, it was of little use when the vampire unexpectedly attacked from the ceiling! Fortunately, loyal Pythagoras distracted the creature, and Lord Richard used a specially prepared rotating stake crossbow – one of the bolts struck the vampire in the heart. The vampire's child-sized body crumbled into dust. `,
        ],
      },
      {
        label: 'Skirmish by the Thames',
        phase: 'Night',
        prose: [
          `Singh (with a harpoon from Lord Richard) and George (who had assumed physical form) entered Cremorne Gardens. They heard a strange song and saw one-eyed Abel walking as if hypnotized toward the Thames. Singh pulled him away and saved him from drowning. George, in ethereal form, dove into the Thames searching for the creature, but instead found a beautiful emerald earring. Then a dark figure leapt from the bushes and attacked Singh and Abel! George, still in physical form and wearing polished armor, charged at the opponent. He felt its scaly body and heard a cry of pain, after which the creature jumped into the water and disappeared, leaving its discarded clothes behind. Singh and Abel's bet remained unresolved.`,
        ],
      },
      {
        label: 'Morning at Hargrave House',
        phase: 'Dawn',
        prose: [
          `The next morning, the Hunters greeted the day alive – which in itself was an achievement, considering the dangers they had faced. They had also dealt with the Limehouse Horror, and Jenny Johnson, the owner of an opium den, decided that in the future she would support Hargrave House whenever they needed help in East London.`,
          `And only the dreams that haunted them that night refused to leave them in peace:
          <ul>
          <li>Singh dreamed of a time when powerful Indians ruled the land alongside enormous reptilian creatures.</li>
          <li>Lord Richard dreamed of the founding of Londinium, Roman roads, and a young boy watching legionaries worship the goddess Cybele.</li>
          <li>Ludwig dreamed of luminous figures of ancient gods who were part of the world's "great circulatory system." One of the figures, with a sapphire-colored throat, turned to him: "I will need you" – it was Theodora Brathwaite.</li>
          </ul>`,
        ],
      },
    ],
  },
  {
    id: 'session-04',
    title: `Moc'h, the Mermaid and the Old Camera `,
    summary:
      `Talented actress Penelope Ladywhite disappeared without a trace after a visit to the mysterious Obscura Society. In the abandoned slaughterhouse of the Figg family in Southwark, Sir George and Lord Richard come face to face with the macabre altar of the pagan pig deity Moc'h. The creature from Cremorne Gardens turns out to be an elaborate hoax. A reception alongside magnate Theodora Brathwaite brings a social scandal.`,
    scenes: [
      {
        label: 'An Unexpected Invitation, an Unexpected Guest',
        phase: 'Dawn',
        prose: [
          'The wind blowing from the Thames brought with it the smell of damp, soot and river mud. In Hargrave House, the day began slowly. Lord Richard, staring out into the street through a large telescope attached to the windowsill, was the first to spot a messenger running down the steps of the residence. On the threshold lay a small letter sealed with the deep, emerald seal of the Royal Geographical Society. The club president, General Herod Barzley, invited distinguished gentlemen to a gala evening featuring the guest of honor – Theodora Brathwaite, the legendary "Queen of Barbados".',
          'Before the Lord and his companion Singh could discuss the contents of the invitation, someone banged on the front door with desperate force. A sobbing Beulah stood on the threshold. Burying her face in Singh\'s arms, she choked out terrible news through her tears: her closest friend, the beautiful actress Penelope Ladywhite, had vanished into thin air. She had been drawn into the circles of the so-called Obscura Society – an elite group of artists and technologists making scandalous, occult photographs. Beulah held in her trembling hand a photograph of Penelope with an unnatural, phosphorescent aura. In the Hargrave library, a connection was immediately found: the name of Atticus Wheteley, an investigator of other dimensions, whose camera had the power to tear the fabric of the world and cast captured souls straight into the abyss of the "Fragrant Void".',
          'The Hunters joined forces. Before setting out to search for Penelope, it was necessary to close the case of the Creature from Cremorne Gardens, which Beulah\'s lover, the young bon-vivant Simon, boasted about in local taverns, and also to investigate the cannibal slaughterhouse of the Figg clan, sealed by Scotland Yard.'
        ]
      },
      {
        label: `The Altar of Moc'h`,
        phase: 'Day',
        prose: [
          'While Ludwig and Singh went to meet the arrogant Simon near the Parliament building, Lord Richard and Sir George Montegu, accompanied by the indispensable hound Pythagoras, directed their carriage to the south bank of the river. The Southwark district struck their senses with a cacophony of roars of driven cattle and the overpowering stench of rancid fat and blood coming from the tannery.',
          `The sealed building with the sign "Figg's Pigs" hid a secret going far beyond ordinary butchery. While Pythagoras scratched the wooden wainscoting behind the shop counter with a loud growl, Sir George, in his incorporeal form, passed through the hidden mechanism of a wardrobe. He found himself in a spacious, underground crypt. In the center of the chamber, in the fumes of rotting meat, stood a primitive stone altar. A severed head of a massive boar was stuck on an iron skewer, and on the stone floor around it human arms and lower legs were arranged in the shape of a blasphemous solar symbol.`,
          `The icy emanation of the pagan deity Moc'h crashed upon the soul of the dead Hunter like a lead bell. George froze, paralyzed by an overpowering fear, feeling his ectoplasmic form begin to dissipate. The situation was saved by Lord Richard – bursting into the crypt with a bare ivory cane, without hesitation he knocked the monstrous head to the ground and smashed the arrangement of bones, cursing to high heaven. Shielding himself with an enchanted pygmy head, upon which the curse of Moc'h descended, he freed George from the dark spell. `,
          `The ghost decided to look deeper into the past of this place. A shocking vision from the day of the wedding appeared to him: Titus Figg carried his chosen one, the young and proud Hortencia in a snow-white dress, over the threshold. However, instead of to the bed, he led her before the altar of Moc'h. There, Hortencia without a shadow of hesitation laid her own right arm on the block, allowing it to be chopped off with an axe as an offering to the deity in exchange for the power and success of their murderous business. In a stash behind the altar, the Hunters found the same wedding dress, dried with black gore, and a pile of clothes of murdered workers.`
        ],
      },
      {
        label: 'Queen of Barbados',
        phase: 'Day',
        prose: [
          `At dusk, the carriage pulled up in front of the marble stairs of the Royal Geographical Society. The club interiors were drowned in the smoke of the finest cigars and the glare of crystal chandeliers. General Herod Barzley proudly presented the star of the evening to the guests. Theodora Brathwaite, clad in a flowing sapphire gown emphasizing her proud, almost monarchal features, focused the gazes of all London high society.`,
          `As the magnate recounted her past corsair exploits in the Caribbean Sea, her pardon by young Queen Victoria and her commercial power, Lord Richard could not withstand the pressure. Tired, aching after the hardships of the day and consumed by anxiety, he began to wash down his stress abundantly with Scotch whisky. Alcohol quickly took away his courtesy. Richard began to loudly mock the present gentlemen and throw arrogant remarks, becoming the laughing stock of the whole salon. Taking advantage of her superiority, Brathwaite asked Richard a ruthless question: who really is Ludwig Virchow to him? The aristocrat, his pride wounded, confessed with brutal honesty what had been boiling inside him for a long time – he called the young German a brazen freeloader and parasite who, instead of hunting in the bush, poisons Hargrave House with his presence.`,
          `Despite Ludwig's humiliation and Lord Richard's compromise, the Hunters returned together to Hargrave House and sat down at the table together to consider the state of affairs. Putting together all the clues, they concluded that the amphibious Fishman from Cremorne Gardens never existed as a supernatural being. It was a cynical hoax organized using fish oil and an elaborate costume. Now it was only necessary to discover the motive and identity of the perpetrator (or perpetrators).`
        ],
      },
      {
        label: `Echoes of the Past`,
        phase: `Dusk`,
        prose: [
          `However, this triumph of intellect opened old wounds of the past. In the quiet of the carriage, each of the Hunters had to confront his own demon:
<ul>
<li> Sir George saw a flashback from the 17th century when his portrait was being painted, and Singh's ancestor, a maharaja and George's friend, brought an African grimoire of black magic to Hargrave House, initiating an alliance that was to end in the flames of betrayal.</li>
<li> Ludwig returned to the moment of his conception in the Prussian primeval forest, where his bleeding mother Anna made a night pact to save the child she carried under her heart.</li>
<li> The boy from the village bitterly remembered an African expedition during which the Explorer deceitfully stole the revered tusks of the great matriarch elephant, hanging today shamelessly above the fireplace as a hunting trophy in Hargrave House.</li></ul>`
        ]
      },
      {
        label: 'Night in Cremorne Gardens',
        phase: 'Night',
        prose: [
          `Singh and Ludwig decided to visit Cremorne Gardens again under the cover of night. Each arrived here for a different purpose, so they separated right past the gate. Singh strode energetically under the scaffolding of the Ferris Wheel - where, as Simon Piedmont testified, the monster was deprived of its dorsal fin. The brave valet found the item he was looking for, but the creature (or rather the person disguised as it) attacked unexpectedly! Fortunately, Singh had brought Pythagoras with him, who chased away the attacker by tearing off its tail! As expected, both the fin and the tail turned out to be part of a costume made of leather and rubber.`,
          `At the same time, in a circus tent smoked with incense, Ludwig Virchow sat down for a private séance with the medium Greco. When the "Seeing Boy" laid out the tarot card depicting the Fool on his forehead, Ludwig decided to test his alleged power. He pulled out a crystal vial with the ashes and clots of the Limehouse Horror, and then smashed it with all his might on the mahogany table. Fragments of glass cut the German's skin, and the cursed vampire blood immediately entered his veins. Ludwig writhed in agony as his right hand, from fingers to wrist, blackened like charred wood, branding him with the indelible mark of darkness. Staggering, Ludwig ran out of the tent onto a narrow path. There, among the shadows, a snow-white albino peacock appeared to him with a glowing bloody eye on its forehead. Its spread plumage blinded Ludwig with a mystical glare - a prophetic vision somehow connected with the Fragrant Void and the disappearance of Penelope Levy. There Singh found him.`,
          `Lord Richard also intended to go to Cremorne Gardens, but never got there. Heading along the coast, he saw Abel Knox on Vauxhall Bridge, climbing over the railing. The Lord rushed towards him and at the last moment caught the would-be suicide, who intended to jump into the depths of the river. The man seemed to be under the influence of some charm, but slowly came to his senses. Sobbing, he only handed Richard a crumpled letter and crawled away into the darkness. On the piece of paper there was only one sentence "Abigail will pay for this!". However, one more detail did not escape Lord Richard's keen eye - in the gutter he noticed a woman's blue glove, which must have fallen out of a passing carriage.`
        ],
      },
      {
        label: 'Madness in Bedlam',
        phase: 'Day',
        prose: [
          `A dirty gray dawn greeted Hargrave House with the smell of burning and soap. In the garden tub, Singh struggled to scrub Pythagoras from river fish oil and soot. To everyone's amazement, the previously brown dog turned out to have a snow-white, flawless coat.`,
          `At the same time, Mrs. Applebee's terrifying squeal came from the kitchen. From the pantry wall, damaged by the vibrations of Bazalgette's city sewer system, stinking, thick sludge began to seep out. Sir George, wishing to finally solve the tormented housekeeper's problem, materialized a clockwork mining mechanism and set off a charge in the chimney flue. A powerful explosion shook the ground floor of the residence, tearing pipes from the walls and covering the whole kitchen with rubble and soot. Hysterically crying, Mrs. Applebee threw her apron at the phantom and declared that she would never set foot in this cursed house again.`,
          `Lord Richard and George went to the infamous hospital for the insane, Bedlam. The ward head, Dr. Rodney Walters, received the gentlemen with cool reserve, leading them to the padded cell of Titus Figg. Bound in a straitjacket, the butcher with madness in his eyes rhythmically hit his shaved head against the soft wall, beating time to a blasphemous rhyme about three little pigs. George caught the insane rhythm and hummed a verse about a bride from the slaughterhouse. Titus, delighted with the joint singing, shouted a new verse: Hortencia sacrificed her hand and family home for the love of Moc'h and the herd of the pig god will grow and grow. Suddenly, a choir of other voices joined Titus - the other inmates on the ward were singing! Worse, Dr. Walters himself began to hum this melody and moved to the cell doors to let the madmen out. For Lord Richard this was too much. The veteran of African wars exploded with fury. He cornered the doctor against the wall and with a powerful blow of his fist broke his nose, and then smashed his head against the floor time after time, until his elegant white coat flowed with blood. From the torn pocket of the unconscious ward head fell an old children's herbarium with a dedication: "For my sweet Hortensia - Dad". Leaving the ward, the Hunters looked up. Above the entrance shone a polished brass commemorative plaque, announcing that the expansion of the facility was financed by a generous donation from Theodora Brathwaite.`,
          `Singh and Ludwig went to Cremorne Gardens once again - this time they wanted to confront the owners of the garden, Thomas Simpson and his daughter, Abigail. Guided by instinct, Singh slipped behind the administrative buildings of the Gardens and caught through the hedge a fragment of an argument between father and daughter. Abigail was strongly opposed to trying to capture the creature and putting it on public display. Shouting her objection, she turned on her heel and rushed forward - straight onto the path where Ludwig stood (waiting for Singh's return). Seeing Abigail alone (and suspecting that she was behind the whole hoax), he decided to cast a charm on her. Unfortunately, the ritual went a bit too well - although the girl was bound to him and would not be able to escape him, the young medium himself felt bound to the girl - and decided that he must protect her. Without thinking long, he fled with her straight to Chen Bao's Opium Den.`
        ],
      },
    ],
  },
  {
    id: 'session-05',
    title: 'The Siren\'s Song and the Sapphire Signet',
    summary:
      `The mystery of the Creature of Cremorne Gardens cracks open: there was no Triton, only a costume – and a siren inside it. Abigail Simpson covered her tracks with hypnosis and, behind Thomas Simpson's back, prepared to sell the gardens to Theodora Brathwaite. Speaking the truth aloud severs Ludwig's bond with the siren, leaving him heartbroken. In the sapphire room Ludwig and Singh wreck the deal, while Lord Richard carries a genuine fragment of a stele bearing the image of the Wheatley Camera out of the Societas Obscura. The siren moves into Hargrave House. The following days bring new shadows: faceless women in Whitechapel, a cat-boy, an all-too-feverish professor and Obert Figg in Theodora's service. The Hunters resolve that next time they will strike at her directly.`,
    scenes: [
      {
        label: 'Scales Beneath the Costume',
        phase: 'Dusk',
        prose: [
          `Dusk found the Hunters over a table strewn with notes. The case of the Creature of Cremorne Gardens looked like a neat hoax – fish oil, rubber and greed – but the costume concealed a deeper truth. Glowing eyes beneath the promenade. Witnesses waking at the end of the pier with a void where their memories should be. Abel Knox, the one-eyed harpooner, twice driven towards the currents of the Thames. Hypnosis so pure could have only one source. A siren.`,
          `A note from Beulah's coat revealed that Simon was having an affair with Abigail. The quarrel overheard through the hedge suddenly made sense: Thomas Simpson wanted to catch the Triton and exhibit it for a fee, and Abigail objected – because she was the Triton. Nor was she his daughter; she had beguiled the old man and played the child he never had. The legend raised the value of the gardens, and the buyer was Theodora Brathwaite.`,
          `To speak the truth aloud, each of them reached back to a day when they had been happy:
<ul>
<li> <strong>Ludwig</strong> stepped off the train onto a Berlin platform, on the threshold of the college of his dreams, while a red balloon floated above the rooftops.</li>
<li> <strong>Lord Richard</strong> stood at the lectern of the Royal Explorers Club among the trophies of his expedition to the source of the Nile.</li>
<li> <strong>Singh</strong>, in a gentlemen's club, received a telegram announcing the death of his father the maharaja, and said: <em>"Gentlemen, today the drinks are on me"</em></li>
<li> <strong>Sir George</strong>, a young 17th-century magician, saw a silent image of King James in a bowl of quicksilver. <em>Next time</em>, he promised himself, <em>I will summon the sound.</em></li></ul>`,
          `The truth was spoken: Abigail Simpson is a siren who wanted to sell Cremorne Gardens to Theodora for the highest possible price.`
        ],
      },
      {
        label: 'The Severed Thread',
        phase: 'Night',
        prose: [
          `At that very moment Ludwig doubled over. The bond with Abigail, which he himself had tied with a ritual, snapped, leaving a cold, physical emptiness. Its last echo showed him an image: the opium den, a curtain, Abigail's yellow shoe peeking from beneath it – and beside her the Man in the Sun Mask.`,
          `The Hunters split up. Ludwig and Singh set off for Chen Bao's opium den, where Ludwig had left the siren, to confront her. Lord Richard and Sir George, incorporeal that night, followed the trail of the Wheatley Camera and the missing Penelope Levy – to the Societas Obscura, a club where things were photographed that ought never to be photographed.`
        ],
      },
      {
        label: 'The Sapphire Room',
        phase: 'Night',
        prose: [
          `When Ludwig did not find Abigail in the room where he had left her, he guessed at once where she might have vanished. He pointed Singh to the curtains of one of the booths. Singh drew the curtain aside with the blade from his cane. In the smoke sat the Man in the Sun Mask.`,
          `<em>"Ah, my favourite clairvoyant Ludwig,"</em> he greeted him. <em>"Your beloved had other business to attend to. Would you care to join her?"</em> The smoke arranged itself into the shape of a siren. When the Hunters blinked, they were suddenly sitting in a sapphire room, across from Abigail and Theodora Brathwaite, who were bent over the deed of sale for the gardens.`,
          `Ludwig, his broken heart written all over his face, said that by giving herself to Theodora the siren was trading one bondage for another. The pen hovered over the paper. For the first time the Hunters saw Theodora lose her composure. Her servant Higgins entered the room – a skeleton in a brown suit with a horse-like face – and clamped his bony fingers on Ludwig's shoulder.`,
          `Singh kept his cool and slipped his explosive pocket watch into Higgins's breast pocket. The detonation made the room drain away like water from a bathtub, and the explosion flattened Higgins. Theodora shielded herself with her hand – and on it gleamed the signet ring of Singh's family. What Singh felt was not that she had stolen it, but that it belonged to her.`,
          `Back in the den, the Man in the Sun Mask sighed, offended: <em>"I spent the whole evening setting the mood here. So, how did the negotiations go?"</em>`
        ],
      },
      {
        label: 'The Painted Door',
        phase: 'Night',
        prose: [
          `The door to the Societas Obscura, not far from Parliament, turned out to be painted on a wall. George sank into the paint, trembling at the thought that the Void that had swallowed Penelope waited on the other side. He made it through – but the journey through the plaster took surprisingly long. Still, he found a hidden lock and let his companion inside.`,
          `The club was a den of decadence: an African room with grandees dressed in leopard skins, an artificial jungle, photographs that would make a respectable household faint. The Lord did not leave unscathed – since that night, photographs capable of ruining his reputation have been circulating around London. But in the Egyptian room, among cardboard columns and a stuffed camel, the explorer's eye spotted a fragment of a genuine ancient Egyptian stele. Among the hieroglyphs was carved the Wheatley Camera. A bottle of wine and a talent for drawing attention to himself were enough for the stone to leave the club under his coat.`,
          `A wine-loosened nobleman also let slip that after the masked ball Theodora held in 1857, a schism arose between her and Queen Victoria. Since that night the Queen has set a course for piety, and the two women have become enemies.`,
          `Sir George, meanwhile, drifted through the walls and watched. Voyeurism had always been his weakness – and that night he gave himself over to it completely.`
        ],
      },
      {
        label: 'A Siren Under Hargrave\'s Roof',
        phase: 'Dawn',
        prose: [
          `In the opium den a decision was made: Abigail would not be punished, but would become an ally. Ludwig touched her face and felt nothing. The siren swore to answer the house's call, and the Man in the Sun Mask announced that he was in the Hunters' debt, then drew on his pipe and fell asleep.`,
          `The Cremorne Gardens case was closed. A siren joined Hargrave House.`,
          `The days passed lazily. A new housekeeper, Irma Thicket, bustled about at breakfast – no one remembered who had brought her in.`
        ],
      },
      {
        label: 'The Girl Without a Face',
        phase: 'Day',
        prose: [
          `<em>"It's started again,"</em> Chen greeted Ludwig. In Whitechapel, children playing hopscotch were singing a counting rhyme about Sally No Face. The washerwoman Clara had been found with her face cut away as neatly as if by a surgeon; rumour spoke of two, perhaps three similar victims. Ludwig decided to visit his college and sound out the physicians there.`,
          `At the department of surgery he was greeted by Dr. Aleksander Van Cleef, professor of anatomy and former surgeon – who was nonetheless offended that his student had neglected him. Ludwig invited him to the opium den by way of apology. Over Singh's cigars, the professor relaxed with every puff of smoke.`,
          `<em>"My dear Ludwig, everyone in the medical community has already heard about this affair,"</em> he said with an eagerness ill-suited to the subject. <em>"Removing a face requires rare skill and the right tools. And it seems there is only one place where one can obtain them."</em> He handed Ludwig an invitation to a private exhibition of surgical instruments at the Crystal Palace – instruments from the Far East, imported for the first time in two decades, ever since the Queen imposed duties on them in her war with Theodora.`
        ],
      },
      {
        label: 'The Nest on the Chimney',
        phase: 'Day',
        prose: [
          `The oldest case of Hargrave House – the Figg family – demanded closure. Lord Richard and Singh visited Lawrence Chesterfield's orphanage; a few pounds and a handful of paste jewellery loosened the children's tongues. Everyone remembered "the strange boy". Since they locked up his father, he had moved north of the Thames, bitten off little Tom's ear, and for a while lived in a great nest on the chimney of a cotton mill – but last week he had moved out.`,
          `Patrick no longer thought he was a bird. Dead rats, a bed of rags and clawed gloves suggested that he was now a cat. The Hunters also concluded that Obert chooses victims dressed in red, drugs them with opium supplied by Theodora and pickles parts of their bodies. Hortencia, meanwhile, had lost her innocence – or perhaps a sweetheart from before her marriage to Titus. The Hunters of Hargrave House were closing in on their quarry, but the game was still dangerous.`
        ],
      },
      {
        label: 'The Epauletted Arm',
        phase: 'Dusk',
        prose: [
          `Ludwig asked Singh, who was tidying up, whether he missed the days when he was a master. <em>"Better not to dwell on it, or the heart may break,"</em> Singh replied.`,
          `In the parlour Beulah wept over a photograph: <em>"My Penelope is leaving."</em> In the picture taken with the Wheatley Camera, Penelope stood further away than before, and in the corner an arm had appeared in an officer's uniform with epaulettes. Lord Richard was certain it was his own uniform. He considered stepping into the photograph. Perhaps not today. Penelope no longer belongs to this world – but as long as she is in the photograph, she can be found.`,
          `Sir George wanted to play a little prank on Irma, the new cook, but the stairs to the kitchen had been strewn with salt. So he appeared to her as a head on a platter. Irma screamed, but did not drop the tray. <em>"Madmen,"</em> she muttered. <em>"Nothing but madmen."</em>`
        ],
      },
      {
        label: `A Dream of Moc'h`,
        phase: 'Night',
        prose: [
          `To grasp the truth about the Figgs, the Hunters looked into the eyes of the swine god. Each of them dreamt of Moc'h and of a sacrifice, and the dreams tangled together. In one, an heir returning to his father's throne had to offer a child to a bloody god – <em>we ate that child.</em> In another, Moc'h recruited the dreamer and then tore him open above the heart on a silver platter, leaving nothing but shame. In the third, a hunt was under way for a tiger – the ancient form of the god, whose head ended up in London.`,
          `On waking, they knew where to look for Hortencia Figg. They could capture her or destroy her.`
        ],
      },
      {
        label: 'The Sapphire Glove',
        phase: 'Night',
        prose: [
          `That night a cart bearing the sign <em>Figg's Pigs</em>, dripping with blood, stopped in the lamplight beneath Parliament. Obert Figg held the reins. A second carriage pulled up alongside, and from it emerged a hand in a sapphire glove.`,
          `<em>"A good friend of your mother's served me faithfully,"</em> said Theodora, <em>"but I have recently lost his services. In return, your god will have many more opportunities."</em>`,
          `Obert agreed.`
        ],
      },
      {
        label: 'The Trophy Room',
        phase: 'Night',
        prose: [
          `The Hunters stayed home and set up a Trophy Room: the Egyptian stele, the elephant's tusks, the Triton's costume and fin, the pygmy heads – alongside relics of Hunters past. A jaw from 1525, torn by Thomas Stapleton from a vampire, Anne Boleyn. A melted crucifix from Edward VI's failed exorcism. A death-heralding harp with which Ravena Silverthang defeated the Faerie Queen – before she herself, drunk on power, had to be stopped by other Hunters. Every trophy was a victory. Some were also a gravestone.`
        ],
      },
    ],
  }
]

/**
 * Merges session base data with English text to produce full Session objects.
 */
export function getSessionsEn(): Session[] {
  return sessions.map((session) => {
    const text = sessionsEn.find((s) => s.id === session.id)
    if (!text) {
      throw new Error(`Missing English text for session: ${session.id}`)
    }
    return {
      ...session,
      title: text.title,
      summary: text.summary,
      scenes: text.scenes,
    }
  })
}
