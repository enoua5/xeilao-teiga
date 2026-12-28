import { Title } from "@mantine/core";

export default function SystemPage() {
    return (
        <>
            <Title>System Rules</Title>
            <h2>Introduction</h2>

            <h2>Conflict Resolution</h2>

            <p>
                Generally, the player characters are assumed to be highly
                competent at their jobs; given proper time and a lack of
                opposition, they can be assumed to be capable of much of what
                their station calls for without question.
            </p>

            <p>
                When the players have something more difficult or risky to
                accomplish, they decide together how to deal with the problem.
                The problem is referred to as a <strong>Situation</strong>, and
                the plan is an <strong>Approach</strong>. Throughout an{" "}
                <strong>Approach</strong>, two d6 dice pools will be built — one
                for the players and one for the <strong>Situation</strong>. The
                players take turns adding to their pool, passing{" "}
                <strong>Initiative Token</strong> between them. When the{" "}
                <strong>Initiative Token</strong> reaches the GM, a{" "}
                <strong>Decisive Moment</strong> occurs; the two pools are
                rolled, 6s are counted as successes. The side with more
                successes wins the roll, with the margin they won by being the{" "}
                <strong>Success Points</strong> they can spend to control the
                narrative in various ways.
            </p>

            <h3>Situations</h3>

            <p>
                Each <strong>Situation</strong> is represented by a d6 dice pool
                called <strong>the Situation Pool</strong>. The{" "}
                <strong>Situation Pool</strong> is divided into{" "}
                <strong>Aspects</strong> of different sizes representing
                distinct parts of the problem, such as a sealed hatch, a bribed
                judge, or an uncontrolled fire. The number of dice an{" "}
                <strong>Aspect</strong> contributes to the{" "}
                <strong>Situation Pool</strong> is its size, and that size
                represents how much work it takes to resolve: each{" "}
                <strong>Success Point</strong> spent against an{" "}
                <strong>Aspect</strong> removes one of its dice, and an{" "}
                <strong>Aspect</strong> is resolved once its last die is gone.
                Some <strong>Abilities</strong> may also work to remove dice
                from the <strong>Situation Pool</strong>.
            </p>

            <p>
                <strong>Aspects</strong> can either be <strong>Static</strong>{" "}
                or <strong>Ticking</strong>. A <strong>Static Aspect</strong>,
                such as a locked door, does not get more dangerous or difficult
                if left for later. A <strong>Ticking Aspect</strong>, such as a
                spreading fire, grows throughout a conflict, gaining a die each
                time a <strong>Decisive Moment</strong> passes without it being
                addressed.
            </p>

            <p>
                The GM may keep some <strong>Aspects</strong> hidden. A{" "}
                <strong>Hidden Aspect</strong> still joins{" "}
                <strong>Decisive Moment</strong> rolls when it’s involved, but
                it may have its size or label hidden until revealed.{" "}
                <strong>Hidden Aspects</strong> may be revealed by the story,
                especially when rolled; or by an <strong>Ability</strong> that
                uncovers it.
            </p>

            <p>
                <strong>Aspects</strong> may also have{" "}
                <strong>Snatch Triggers</strong> that allow the GM to take the{" "}
                <strong>Initiative Token</strong> away from the players when
                their condition is met; for example, a spatial rift might snatch
                it whenever a <strong>Module</strong> that uses{" "}
                <em>Blue Energy</em> is used. <strong>Snatch Triggers</strong>{" "}
                are usually hidden until discovered.
            </p>

            <p>
                As the narrative evolves, players may also find the{" "}
                <strong>Situation Pool</strong> changing against them in other
                ways. The GM may add new <strong>Aspects</strong> to a{" "}
                <strong>Situation</strong> as fresh problems arise, and a{" "}
                <strong>Situation</strong> that wins a{" "}
                <strong>Decisive Moment</strong> roll gives the GM{" "}
                <strong>Success Points</strong> of their own to spend.
            </p>

            <h3>Approaches</h3>

            <p>
                An <strong>Approach</strong> is the players’ plan for resolving
                a <strong>Situation</strong>. The players build up a pool of d6s
                called the <strong>Approach Pool</strong> throughout any one
                given <strong>Approach</strong>. The{" "}
                <strong>Approach Pool</strong> resets if the players decide to{" "}
                <strong>Regroup</strong> and replan, but this also refreshes any
                used <strong>Trainings</strong> or <strong>Abilities</strong>.
            </p>

            <p>
                An <strong>Approach</strong> is aimed at some part of the{" "}
                <strong>Situation</strong> in particular. When the players
                commit to an <strong>Approach</strong>, they name which{" "}
                <strong>Aspects</strong> of the <strong>Situation</strong> they
                intend to deal with. Typically, only those{" "}
                <strong>Aspects’</strong> dice will be used in the{" "}
                <strong>Decisive Moment</strong> roll, but others may join on.
            </p>

            <p>
                How well the players have separated the <strong>Aspects</strong>{" "}
                from each other comes down to the roleplay, and the GM decides
                which <strong>Aspects</strong> are involved in any given roll.
                If a guard stands watch over a sealed hatch, then forcing the
                hatch open means facing the guard as well, and both{" "}
                <strong>Aspects</strong> roll against the players; however,
                dealing with the guard alone doesn’t bring the hatch into the
                roll.
            </p>

            <p>
                The player with the <strong>Initiative Token</strong>{" "}
                contributes to the <strong>Approach Pool</strong> by describing
                something they do that helps the plan along and naming a{" "}
                <strong>Training</strong> that applies to it. The number of dice
                added is the number of <strong>Training Pips</strong> in that{" "}
                <strong>Training</strong>. Each <strong>Training</strong> may
                only be used once per <strong>Approach</strong>, so an{" "}
                <strong>Approach</strong> will need to employ a broad range of
                skills.
            </p>

            <h3>Initiative</h3>

            <p>
                The <strong>Initiative Token</strong> marks whose turn it is.
                Only the player holding it may contribute to the{" "}
                <strong>Approach Pool</strong>.
            </p>

            <p>
                At the start of an <strong>Approach</strong>, the GM gives the{" "}
                <strong>Initiative Token</strong> to the player whose{" "}
                <strong>Station</strong> notices the <strong>Situation</strong>{" "}
                first. For example, the arrival of a diplomat may start with{" "}
                <em>Command</em>, or an ambush may start with <em>Defense</em>.
            </p>

            <p>
                When a player takes the <strong>Initiative Token</strong>, they
                make one contribution using one of their present characters,
                then they pass it to another player. Some{" "}
                <strong>Abilities</strong> allow attaching a{" "}
                <strong>Setup</strong> when passing, granting the next player
                some bonus.
            </p>

            <h4>Pressure</h4>

            <p>
                If a player passes the <strong>Initiative Token</strong> to a
                player that has already had it since the last{" "}
                <strong>Decisive Moment</strong>, the <strong>Pressure</strong>{" "}
                increases by one, and the GM rolls dice equal to the{" "}
                <strong>Pressure</strong>. If any of these dice roll a 6, the GM
                may snatch the <strong>Initiative Token</strong>.
            </p>

            <p>
                <strong>Pressure</strong> resets to zero at each{" "}
                <strong>Decisive Moment</strong>.
            </p>

            <h4>Snatching</h4>

            <p>
                When the GM snatches the <strong>Initiative Token</strong>, the
                action that prompted it is resolved, but no further
                contributions may be made before the{" "}
                <strong>Decisive Moment</strong>, unless an{" "}
                <strong>Ability</strong> allows for it.
            </p>

            <p>
                The GM may snatch the <strong>Initiative Token</strong> when:
            </p>

            <ul>
                <li>
                    A <strong>Pressure</strong> roll shows a 6
                </li>
                <li>
                    A <strong>Ticking Aspect</strong> is neglected too long
                </li>
                <li>
                    An <strong>Aspect’s Snatch Trigger</strong> is met
                </li>
                <li>The narrative leaves no room for player action</li>
            </ul>

            <h3>Decisive Moments</h3>

            <p>
                A <strong>Decisive Moment</strong> is the point at which the
                attempts to solve the problem resolve. It occurs whenever the{" "}
                <strong>Initiative Token</strong> reaches the GM, whether
                snatched or passed by the players to start the{" "}
                <strong>Decisive Moment</strong>.
            </p>

            <p>
                Both pools are rolled and successes are counted. The side with
                more successes wins and receives <strong>Success Points</strong>{" "}
                equal to the difference. If the two sides tie, no one takes any{" "}
                <strong>Success Points</strong>, but{" "}
                <strong>Ticking Aspects</strong> still evolve. Any other special{" "}
                <strong>Pools</strong> are rolled as well.
            </p>

            <p>
                After a <strong>Decisive Moment</strong>, the non-succeeding
                dice are removed from the <strong>Approach Pool</strong>. The{" "}
                <strong>Trainings</strong> and <strong>Abilities</strong> spent
                on it remain spent until the players regroup and start a new{" "}
                <strong>Approach</strong>.
            </p>

            <p>
                The side that won also chooses which player takes the{" "}
                <strong>Initiative Token</strong> next, as they’re in a position
                to more easily take initiative on the plan. On a tie, the GM
                chooses.
            </p>

            <h3>Success Points</h3>

            <p>
                <strong>Success Points</strong> are spent by whichever side won
                the <strong>Decisive Moment</strong>, and may be spent on
                controlling the narrative. When the crew wins, their{" "}
                <strong>Success Points</strong> are divided between the players,
                and each player spends their share.
            </p>

            <p>
                The players may spend their points to remove an equivalent
                number of dice from any <strong>Aspect</strong> involved in the{" "}
                <strong>Decisive Moment</strong>, to set up narrative advantages
                for the moments to come, accomplish story goals, or use{" "}
                <strong>Abilities</strong> that cost{" "}
                <strong>Success Points</strong>. The GM sets what a story
                element is worth; with a similar scale in scope-to-cost as the{" "}
                <strong>Aspects</strong>.
            </p>

            <p>
                When the <strong>Situation</strong> wins, the GM spends their
                points by the same rules, adding dice to an{" "}
                <strong>Aspect</strong>, bringing a new <strong>Aspect</strong>{" "}
                into the <strong>Situation</strong>, or inflicting{" "}
                <strong>Harm</strong> on the crew.
            </p>

            <h3>Harm</h3>

            <p>
                When the GM spends <strong>Success Points</strong> to injure a
                character, they create a <strong>Harm Aspect</strong>. This is a
                named injury or impairment attached to a character. This{" "}
                <strong>Harm Aspect</strong> costs the GM one{" "}
                <strong>Success Point</strong> per die, and joins the{" "}
                <strong>Situation</strong> <strong>Pool</strong> like any other{" "}
                <strong>Aspect</strong>. Players may chip dice from a{" "}
                <strong>Harm Aspect</strong> using their own{" "}
                <strong>Success Points</strong> like they would for any other{" "}
                <strong>Aspect</strong>.
            </p>

            <p>
                While a <strong>Harm Aspect</strong> is applied to a character
                the GM may rule that particular <strong>Trainings</strong> or{" "}
                <strong>Abilities</strong> are unavailable for use, as the
                impairment stops the character from using it effectively.
            </p>

            <p>
                A <strong>Situation</strong> is not resolved until every{" "}
                <strong>Aspect</strong> is resolved, including{" "}
                <strong>Harm Aspects</strong>. Even if the initial situation has
                been handled, tending to injuries and getting the crew ready for
                the next encounter is part of the task at hand.
            </p>

            <h4>Out of Action</h4>

            <p>
                The GM may spend <strong>Success Points</strong> to take a
                character <strong>Out of Action</strong>. This costs five
                points, and one less for each die of <strong>Harm</strong>{" "}
                currently carried by the character, to a minimum of one point. A
                character who is <strong>Out of Action</strong> makes no further
                contributions and cannot be used effectively until the{" "}
                <strong>Situation</strong> is resolved, even if they remain
                conscious. Their <strong>Harm Aspects</strong> remain in the{" "}
                <strong>Situation Pool</strong>.
            </p>

            <h4>Dying or being captured</h4>

            <p>
                A character who is <strong>Out of Action</strong> is in a
                critically life-threatening situation. If the{" "}
                <strong>Situation</strong> can be resolved, the character can
                receive the care they need to be able to make a full recovery.
                However, if the crew abandons the <strong>Situation</strong>{" "}
                unresolved while characters are <strong>Out of Action</strong>,
                the <strong>Out of Action</strong> characters are left
                defenseless. They may die, be captured, or face some other
                consequence of the GM’s choosing. Note that{" "}
                <strong>Regrouping</strong> to try a new{" "}
                <strong>Approach</strong> is not abandoning a{" "}
                <strong>Situation</strong>, only fully leaving it is.
            </p>

            <h4>Repairs and Triage</h4>

            <p>
                When contributing to an <strong>Approach</strong>, players may
                opt to contribute to the special <strong>Repair</strong> and{" "}
                <strong>Triage Pools</strong> instead of the normal{" "}
                <strong>Approach Pool</strong>. These contributions still use
                the usual rules for <strong>Trainings</strong>.
            </p>

            <p>
                At each <strong>Decisive Moment</strong>, the pools are rolled
                alongside the <strong>Approach Pool</strong>. Each 6 rolled in
                the <strong>Repair Pool</strong> removes one die from a chosen{" "}
                <strong>Damage Aspect</strong>. Each 6 rolled in the{" "}
                <strong>Triage Pool</strong> either removes one die from a{" "}
                <strong>Harm Aspect</strong> or restores one{" "}
                <strong>Available Crew</strong>. These pools are rolled
                unopposed, and can be used regardless of the side that wins the{" "}
                <strong>Decisive Moment</strong>. Both pools empty after being
                used.
            </p>

            <h2>The Characters</h2>

            <p>
                You will be playing the staff of one of the ship’s six{" "}
                <strong>Stations</strong>. The main character you will be
                playing will be the <strong>Station Chief</strong>. You will
                also create two <strong>Lieutenants</strong> supporting your{" "}
                <strong>Station Chief</strong> in their duties, which you can
                play directly when it’s useful. If your{" "}
                <strong>Station Chief</strong> dies or leaves the crew, you will
                have the opportunity to promote one of your{" "}
                <strong>Lieutenants</strong> into a{" "}
                <strong>Station Chief</strong>.
            </p>

            <h3>Training</h3>

            <p>
                Each character has a collection of <strong>Trainings</strong>{" "}
                they have practice and experience in. Each{" "}
                <strong>Training</strong> belongs to a broad{" "}
                <strong>Category</strong> of related skills, where experience in
                a <strong>Training</strong> can support other domains in the
                same <strong>Category</strong> — someone who has extensively
                studied galactic history can be expected to have picked up{" "}
                <em>something</em> about xenobiology even if it’s not their
                expertise.
            </p>

            <p>
                <strong>Trainings</strong> are acquired through{" "}
                <strong>Studies</strong>. Each <strong>Study</strong> grants two{" "}
                <strong>Training Pips</strong> to one <strong>Training</strong>{" "}
                and one <strong>Training Pip</strong> to another{" "}
                <strong>Training</strong> in the same <strong>Category</strong>.
                Either <strong>Training</strong> may be one you already hold or
                one you are picking for the first time, and no{" "}
                <strong>Training</strong> may hold more than five{" "}
                <strong>Training Pips</strong>.
            </p>

            <p>
                When a character contributes to an{" "}
                <strong>Approach Pool</strong>, the number of dice they add is
                the number of <strong>Training Pips</strong> allocated to the{" "}
                <strong>Training</strong> they’re using. For example, a
                character contributing using <em>Controlled Demolitions</em> (
                <strong>Tech</strong>) 3 adds three dice.
            </p>

            <p>
                A character may also contribute to something they have no
                specific <strong>Training</strong> in, so long as it’s within a{" "}
                <strong>Category</strong> they have studied. An{" "}
                <strong>Untrained Contribution</strong> adds dice equal to the
                number of <strong>Trainings</strong> the character holds in that{" "}
                <strong>Category</strong>, and may only be made once per{" "}
                <strong>Category</strong> per <strong>Approach</strong>. I.e., A
                character with three <strong>Tech Trainings</strong> working on
                an unfamiliar piece of machinery adds three dice.
            </p>

            <p>
                Each <strong>Training</strong> may only be used once per{" "}
                <strong>Approach</strong>, so the number of{" "}
                <strong>Trainings</strong> a character holds is their endurance,
                while their <strong>Training Pips</strong> are their force. A
                character who spreads their <strong>Studies</strong> widely will
                find something to offer all through an <strong>Approach</strong>
                ; whereas one who focuses them will provide more quicker, but
                for less of the <strong>Approach</strong>.
            </p>

            <p>
                Each <strong>Training</strong> should also be chosen with a{" "}
                <strong>Temperament</strong> describing <em>how</em> the
                character approaches the skill. Are you a{" "}
                <em>Reckless Pilot</em> or an <em>Observant Pilot</em>? Are you
                an <em>Energizing Speaker</em> or an <em>Inspiring Speaker</em>?
                In situations where your <strong>Temperament</strong> is a
                benefit, you add an extra die when using your{" "}
                <strong>Training</strong>, and in situations where your{" "}
                <strong>Temperament</strong> is a hindrance, you add one fewer.
                A <em>Reckless Pilot</em> may have an easier time hitting
                overspeed to make it past a closing bay door, while an{" "}
                <em>Observant Pilot</em> may have an easier time identifying
                where an enemy drone disappeared to.
            </p>

            <p>
                Both your <strong>Trainings</strong> and their{" "}
                <strong>Temperaments</strong> are open for you to create to
                describe your character.
            </p>

            <h4>Categories</h4>

            <p>
                <strong>Body</strong> — physical action, endurance, combat.
                Consider{" "}
                <em>
                    Close Quarters, Zero-G Movement, Marksmanship, Infiltration,
                    Endurance, Heavy Lifting
                </em>
                .
            </p>

            <p>
                <strong>Tech</strong> — building, repairing, operating. Consider{" "}
                <em>
                    Piloting, Reactor Operation, Jerry-Rigging, Sensors,
                    Demolition, Manufacturing
                </em>
                .
            </p>

            <p>
                <strong>People</strong> — leading, connecting, convincing.
                Consider{" "}
                <em>
                    Negotiation, Command, Xenoetiquette, Intimidation, Poetry,
                    Therapy
                </em>
                .
            </p>

            <p>
                <strong>Lore</strong> — science, reasoning, history. Consider{" "}
                <em>
                    Xenobiology, Galactic History, Astro-Navigation,
                    Cryptography, Theology, Strategy.
                </em>
            </p>

            <p>
                <strong>Medicine</strong> — treating injuries, surgery,
                pharmacology. Consider{" "}
                <em>
                    Field Surgery, Triage, Gene Therapy, Psychiatry,
                    Xenomedicine, Toxicology.
                </em>
            </p>

            <p>
                <strong>Magic</strong> — practical magic, elemental casting,
                potioneering. Consider{" "}
                <em>
                    Time Bending, Draconic Relations, Warp Engines,
                    Gravitational Systems, Consumer Potioneering
                </em>
                .
            </p>

            <p>
                <strong>Attunement</strong> — intuitive magic, souls,
                connection. Consider{" "}
                <em>
                    Composure, Awareness, Past-Life Recall, Elemental Sensing,
                    Meditation, Conviction
                </em>
                .
            </p>

            <h4>Starting Trainings</h4>

            <p>
                To begin, a <strong>Station Chief</strong> takes four{" "}
                <strong>Studies</strong>, and each <strong>Lieutenant</strong>{" "}
                takes two. No <strong>Training</strong> may start with more than
                three <strong>Training Pips</strong>, though this restriction
                will be lifted at your first <strong>Milestone</strong>.
            </p>

            <p>
                While choosing your starting <strong>Trainings</strong> for your
                character, consider what skills their history would have brought
                them, and what their skills would have brought into their
                history.
            </p>

            <h3>Abilities</h3>

            <p>
                In addition to their <strong>Trainings</strong>, each character
                has a handful of <strong>Abilities</strong> describing the
                unique skills they bring to the team. A character’s{" "}
                <strong>Species</strong> and <strong>Subspecies</strong> each
                grant one. A character’s <strong>Station</strong> also grants
                them a <strong>Station Ability</strong>, and{" "}
                <strong>Station Chiefs</strong> get a <strong>Specialty</strong>
                . More <strong>Abilities</strong> can be added either through
                the effects of <strong>Equipment</strong> or as granted by the
                GM as the story evolves.
            </p>

            <p>
                <strong>Abilities</strong> can either be <strong>Knacks</strong>{" "}
                or <strong>Feats</strong>. A <strong>Knack</strong> is generally
                a passive ability that always applies, or that can be used once
                per <strong>Approach</strong>. A <strong>Feat</strong> has a{" "}
                <strong>Success Point</strong> cost, allowing{" "}
                <strong>Success Points</strong> to be spent on activating the{" "}
                <strong>Feat</strong> to get more out of a win in a{" "}
                <strong>Decisive Moment</strong>.
            </p>

            <h4>Ticking Effects</h4>

            <p>
                Some <strong>Abilities</strong> let the players set something in
                motion that keeps working on its own, such as a fire spreading
                through an enemy hull or a virus loose in their systems. This is
                a <strong>Ticking Effect</strong>, placed on a particular{" "}
                <strong>Aspect</strong>.
            </p>

            <p>
                At the end of each <strong>Decisive Moment</strong> after it is
                placed, a <strong>Ticking Effect</strong> removes one die from
                its <strong>Aspect</strong>. It lasts until that{" "}
                <strong>Aspect</strong> is resolved, or until the GM spends a{" "}
                <strong>Success Point</strong> to end it.
            </p>

            <p>
                Players can only create <strong>Ticking Effects</strong> through{" "}
                <strong>Abilities</strong> that say so.
            </p>

            <h4>Making Your Own</h4>

            <p>
                The <strong>Abilities</strong> listed here are defaults, not
                requirements. If one doesn’t fit the character you’re making,
                you’re free to work with the GM to create your own.
            </p>

            <p>
                A good <strong>Knack</strong> is something the character can do
                reliably, equivalent to two or three dice, or a small bend to
                the rules. A good <strong>Feat</strong> is worth whatever cost
                is assigned to it, keeping in mind the{" "}
                <strong>Success Points</strong> could also be spent on things
                like removing an <strong>Aspect</strong> die.
            </p>

            <p>
                You may ask or be asked to make your custom{" "}
                <strong>Ability</strong> stronger or weaker as needed as the
                campaign progresses and it’s seen in action more.
            </p>

            <h3>Species</h3>

            <h4>Solarian</h4>

            <p>
                The Solarian species are not related genetically, but are still
                related spiritually. They hail from the Sol system and are known
                for their history as guardians of the elements, as well as their
                advanced medical science.
            </p>

            <p>
                <strong>Knack:</strong> <em>Freedom of Form.</em> Solarians have
                refined their mastery over the body for centuries with a long
                history of genetic, surgical, and cybernetic modification. An
                unmodified Solarian is vanishingly rare, largely confined to
                small insular communities on Fein. Work with the GM to decide
                how you’ve been modified from your base form. Once per{" "}
                <strong>Approach</strong>, when your modification is relevant to
                what you are doing, add two dice.
            </p>

            <h5>Human</h5>

            <p>
                <strong>Knack:</strong> <em>Endurance.</em> Early humans
                contended with persistence hunting, hunting game and imps alike.
                You have the ability to push on when others would falter. Once
                per <strong>Approach</strong>, you may use a{" "}
                <strong>Training</strong> you have already spent.
            </p>

            <h5>Haiseni</h5>

            <p>
                <strong>Knack:</strong> <em>Animal Form</em>. Your genetic
                metastructure carries the genes of up to two species. Choose
                your two species. Each grants you an extra{" "}
                <strong>Training</strong> at one pip reflecting something the
                animal is built for. These extra trainings cannot be upgraded
                past one pip.
            </p>

            <h5>Android</h5>

            <p>
                <strong>Knack:</strong> <em>Process Analytics</em>. While most
                beings have to deeply practice introspection in order to tell
                past-life memories apart from their own paranoid thoughts,
                androids can analyze their inner processes with precision,
                allowing them to identify the otherwise random-seeming bitflips
                that make up their consciousness. Once per{" "}
                <strong>Approach</strong>, reroll up to three dice in the{" "}
                <strong>Approach Pool</strong> that did not come up 6.
            </p>

            <h4>Tlaͯkeͣpeͬ</h4>

            <p>
                The Tlaͯkeͣpeͬ are a humanoid species that live in small families
                of psychically linked bodies. Each body shares a mind with the
                body it budded from, creating a hive-mind individual. This link
                exists directly only between a child and parent body, and is
                severed if a body dies or is too far separate for too long;
                splitting the hive mind into two individuals from that point.
                Related hive minds tend to fill the same social roles for
                generations, keeping entire memories and a continuity of self
                through the centuries.
            </p>

            <p>
                <strong>Knack:</strong> <em>Hive Mind</em>. You are a single
                individual living in multiple bodies. You get two bodies that
                can be used in <strong>Situations</strong>. Bodies share one set
                of <strong>Trainings</strong> and usage of those{" "}
                <strong>Trainings</strong> per <strong>Approach</strong>;
                however, they coordinate perfectly and can collaborate on{" "}
                <strong>Approaches</strong> from great distances between each
                other. Physical harm to a body affects only that body; anything
                reaching the mind or soul affects all of them at once.
            </p>

            <h5>Gallant Clan</h5>

            <p>
                <strong>Feat:</strong> <em>Strings to Pull</em> (1 point).
                Someone in your clan is owed a favor, and the clans remember
                your contributions. When you use this <strong>Feat</strong>,
                declare that a useful contact, document, or asset is owed to
                you.
            </p>

            <h5>Meyvn Clan</h5>

            <p>
                <strong>Knack:</strong> <em>Inherited Craft.</em> You have
                centuries of trade and practice remembered first-hand. Your{" "}
                <strong>Untrained Contributions</strong> add two additional
                dice.
            </p>

            <h5>Vigil Clan</h5>

            <p>
                <strong>Feat:</strong> <em>Take the Hit</em> (1 point). You have
                experience in how to distribute burdens evenly to keep moving
                forward. Clear a <strong>Harm Aspect</strong> from any body of
                yours, or from an ally you can reach.
            </p>

            <h4>Gleam</h4>

            <p>
                The Gleam were an aquatic species for much of their history.
                They were also likely the first species to have visited another
                star. Early in their starfaring time, however, their homestar
                collapsed and destroyed their homeworld. The survivors have
                lived in communal stations in deep space since.
            </p>

            <p>
                <strong>Knack</strong>: <em>Void Adapted.</em> Generations on
                the station have left the Gleam better suited to life in space
                than to life on a natural body. You can go hours without
                breathing, you are comfortable without gravity, and being
                exposed to the vacuum of space is only uncomfortable. This may
                allow you to contribute to <strong>Approaches</strong> in places
                the rest of the crew cannot go; and once per{" "}
                <strong>Approach</strong> you may add two dice when breath,
                pressure, or the absence of gravity matter to what you are
                doing.
            </p>

            <h5>Big Gleam</h5>

            <p>
                <strong>Knack:</strong> <em>Mass in Motion.</em> You are large,
                strong, and have the ability to leverage that size expertly.
                Once per <strong>Approach</strong>, add two dice when force,
                bulk, or being immovable helps.
            </p>

            <h5>Small Gleam</h5>

            <p>
                <strong>Knack:</strong> <em>Shifting Camouflage.</em> Your
                skin’s shifting colors evolved for hiding long before they were
                repurposed for talking. Once per <strong>Approach</strong>, add
                two dice when going unseen or unrecognized matters.
            </p>

            <h4>S’hàkwa͐</h4>

            <p>
                The S’hàkwa͐ are a genus vaguely resembling pterosaurs. The
                surface of their homeworld is largely oceanic, where they
                evolved for navigating between its islands. Their home is a
                known <em>haunted world</em>, having a much lower population
                than in the previous universes and thus filled with spirits
                seeking reincarnation. S’hàkwa͐ spiritual knowledge and practice
                has become very advanced in dealing with this.
            </p>

            <p>
                <strong>Feat:</strong> <em>Conviction</em> (2 points). While
                other groups learned to work magic through specific aspects of
                the universe’s mechanics, the S’hàkwa͐ learned to influence
                Xeilao Teiga’s understanding of Itself directly. When you use
                this <strong>Feat</strong>, declare one small thing about the{" "}
                <strong>Situation</strong> to be true. It is, and it always was.
            </p>

            <h5>Tropical</h5>

            <p>
                <strong>Knack:</strong> <em>Flying.</em> You can fly moderate
                distances. This may allow you to contribute to{" "}
                <strong>Approaches</strong> from places the rest of the crew
                cannot reach; and once per <strong>Approach</strong>, you may
                add two dice when height, speed, or a view from above matters.
            </p>

            <h5>Polar</h5>

            <p>
                <strong>Knack:</strong> <em>Spiritual Companions.</em> Aiding
                spirits is a near daily occurrence for the people in your
                homelands, and many of those spirits are thankful for the help.
                Once per <strong>Approach</strong>, add two dice to any{" "}
                <strong>Attunement</strong> contribution.
            </p>

            <h4>Nylen</h4>

            <p>
                The Nylen are a genus of species vaguely resembling large
                rodents. They are ambulatory on either two or four legs and can
                easily switch to whichever is more convenient to the task at
                hand. The Nylen and Solarians have a long history together, each
                being the first extrastellar groups the other encountered.
            </p>

            <p>
                <strong>Knack</strong>: <em>Flexible Movement</em>. A Nylen can
                stand to use their hands or drop on all fours to run. Once per{" "}
                <strong>Approach</strong>, add two dice when speed, agility, or
                navigating cramped spaces helps.
            </p>

            <h5>Venomous</h5>

            <p>
                <strong>Feat:</strong> <em>Envenom</em> (1 point). You have
                venomous stingers on your tail. You may use them to remove two
                dice from a living <strong>Aspect</strong> rather than one.
            </p>

            <h5>Fast</h5>

            <p>
                <strong>Knack:</strong> <em>Quick Reflexes.</em> You are fast to
                react, and fast to act. Once per <strong>Approach</strong>, when
                a <strong>Decisive Moment</strong> occurs, you may make one more
                contribution using an unspent <strong>Training</strong> before
                the dice are rolled.
            </p>

            <h5>Sturdy</h5>

            <p>
                <strong>Knack:</strong> <em>Durable.</em> Your thicker skin and
                fat protect you from harm. The first{" "}
                <strong>Harm Aspect</strong> placed on you in any{" "}
                <strong>Approach</strong> is one die smaller.
            </p>

            <h3>Station</h3>

            <p>
                Every member of the crew works under one of the six{" "}
                <strong>Stations</strong>: <em>Command</em>, <em>Defense</em>,{" "}
                <em>Engineering</em>, <em>Ops</em>, <em>Weapons</em>, and{" "}
                <em>Welfare</em>. Each player runs one of the{" "}
                <strong>Stations</strong>, with their{" "}
                <strong>Station Chief</strong> and <strong>Lieutenants</strong>{" "}
                serving the leadership roles for that <strong>Station</strong>.
            </p>

            <p>
                Each station comes with a <strong>Duty.</strong> The{" "}
                <strong>Duty</strong> is something the player running a{" "}
                <strong>Station</strong> tracks for their team; for example,{" "}
                <em>Engineering</em> tracks <strong>Resources</strong> and which{" "}
                <strong>Modules</strong> are <strong>Active</strong>, and so
                players need to ask the <em>Engineering</em> player for that
                information.
            </p>

            <p>
                Each <strong>Station</strong> grants some{" "}
                <strong>Abilities</strong>. The <strong>Station</strong>{" "}
                <strong>Ability</strong> is an <strong>Ability</strong> granted
                to all characters in that <strong>Station</strong>, both{" "}
                <strong>Chiefs</strong> and <strong>Lieutenants</strong>. Each{" "}
                <strong>Station Chief</strong> also chooses a{" "}
                <strong>Specialty</strong> from their <strong>Station</strong>,
                granting an additional <strong>Ability</strong>.
            </p>

            <h4>Command</h4>

            <p>
                The <em>Command</em> station is the executive authority on the
                ship. They facilitate the coordination of the team, lead based
                on the advice of the other stations, and manage diplomacy.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the{" "}
                <strong>Pressure</strong> and which players have held the{" "}
                <strong>Initiative Token</strong> since the start of a round.
                You also decide when to call a <strong>Regroup</strong>. When a{" "}
                <strong>Decisive Moment</strong> is called, you will gather the{" "}
                <strong>Approach Pool</strong> and make the roll.
            </p>

            <p>
                <strong>Knack:</strong> <em>Careful Retreat.</em> Once per{" "}
                <strong>Situation</strong>, when you call a{" "}
                <strong>Regroup</strong>, keep up to three dice in the{" "}
                <strong>Approach Pool</strong>.
            </p>

            <h4>Defense</h4>

            <p>
                The <em>Defense</em> station is in charge of the safety of the
                ship and its crew. They oversee measures to keep the crew out of
                danger, to keep the crew safe when in danger, and to set the
                crew&rsquo;s tactics alongside <em>Weapons</em>.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the{" "}
                <strong>Harm Aspects</strong> and{" "}
                <strong>Damage Aspects</strong> currently in play, and to roll
                the dice from <strong>Harm</strong> and <strong>Damage</strong>{" "}
                <strong>Aspects</strong> in a <strong>Decisive Moment</strong>.
                You will work with <em>Weapons</em> to agree on an{" "}
                <strong>Approach</strong> to pursue.
            </p>

            <p>
                <strong>Knack:</strong> <em>Prepared Action</em>. Once per{" "}
                <strong>Decisive Moment</strong>, cancel a{" "}
                <strong>Snatch</strong> from a known{" "}
                <strong>Snatch Trigger</strong> on an <strong>Aspect</strong>.
            </p>

            <h4>Engineering</h4>

            <p>
                The <em>Engineering</em> station is in charge of the ship’s
                engines and resources. They keep the ship running efficiently
                and perform repairs of its machinery.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the ship’s{" "}
                <strong>Resource</strong> budgets, and which{" "}
                <strong>Modules</strong> are <strong>Active</strong>, and to
                make the final call on which <strong>Modules</strong> to
                allocate <strong>Resources</strong> to. When a{" "}
                <strong>Decisive Moment</strong> is called, you will roll the{" "}
                <strong>Repair Pool</strong> and spend its successes on removing{" "}
                <strong>Damage Aspects</strong>.
            </p>

            <p>
                <strong>Knack:</strong> <em>Prime</em>. Once per{" "}
                <strong>Decisive Moment</strong>, when you pass the{" "}
                <strong>Initiative Token</strong>, attach a{" "}
                <strong>Setup</strong> allowing the next player&rsquo;s
                contribution to add an extra die. A pass with a <em>Prime</em>{" "}
                attached doesn&rsquo;t raise <strong>Pressure</strong>.
            </p>

            <h4>Ops</h4>

            <p>
                The <em>Ops</em> station is in charge of the ship’s sensors and
                computational resources. They keep watch for hidden threats,
                handle communications, and track the status of problems the crew
                faces.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the information
                discovered about the <strong>Situation</strong>. Information
                like <strong>Snatch Triggers</strong> and{" "}
                <strong>Hidden Aspects</strong> will not remain displayed after
                discovery; you will need to record and organize it. You also get
                the final say in which <strong>Modules</strong> to{" "}
                <strong>Overclock</strong>. When a{" "}
                <strong>Decisive Moment</strong> is called, the GM will hand you
                dice from <strong>Hidden Aspects</strong> to roll against the{" "}
                <strong>Approach Pool</strong>.
            </p>

            <p>
                <strong>Feat:</strong> <em>Recon</em> (1 point). Reveal one{" "}
                <strong>Hidden Aspect</strong> or{" "}
                <strong>Snatch Trigger</strong>.
            </p>

            <h4>Weapons</h4>

            <p>
                The <em>Weapons</em> station is in charge of the ship’s
                firepower and munitions. They oversee the weapons and ammunition
                storage, and set the crew&rsquo;s tactics alongside{" "}
                <em>Defense</em>.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the status and damage of
                opposing forces, recording the sizes of known{" "}
                <strong>Aspects</strong> and the{" "}
                <strong>Ticking Effects</strong> applied against enemy forces.
                When a <strong>Decisive Moment</strong> is called, the GM will
                hand you the dice from known <strong>Aspects</strong> to roll
                against the <strong>Approach Pool</strong>. You will work with{" "}
                <em>Defense</em> to agree on an <strong>Approach</strong> to
                pursue.
            </p>

            <p>
                <strong>Knack:</strong> <em>Controlling Fire</em>. Once per{" "}
                <strong>Decisive Moment</strong>, after you contribute against a
                hostile <strong>Aspect</strong>, lower <strong>Pressure</strong>{" "}
                by one.
            </p>

            <h4>Welfare</h4>

            <p>
                The <em>Welfare</em> station is in charge of crew health and
                morale. They oversee the quarters, provisions, recreation, and
                health.
            </p>

            <p>
                Your <strong>Duty</strong> is to track the ship&rsquo;s{" "}
                <strong>Provisions</strong>, <strong>Morale</strong>, and{" "}
                <strong>Available Crew</strong>. You also make the final call on
                how the crew&rsquo;s <strong>Success Points</strong> are divided
                between players. When a <strong>Decisive Moment</strong> is
                called, you will roll the <strong>Triage Pool</strong> and spend
                its successes on removing <strong>Harm Aspects</strong> and
                restoring <strong>Available Crew</strong>.
            </p>

            <p>
                <strong>Knack:</strong> <em>First Responder</em>. Once per{" "}
                <strong>Approach</strong>, you can roll the{" "}
                <strong>Triage Pool</strong> and spend its successes outside of
                a <strong>Decisive Moment</strong>, and immediately{" "}
                <strong>Activate</strong> crewed <strong>Modules</strong> the
                restored <strong>Available Crew</strong> allows for.
            </p>

            <h3>Advancement</h3>

            <p>
                Throughout a campaign, the GM will declare that your crew has
                reached <strong>Milestones</strong> along your journey. At each{" "}
                <strong>Milestone</strong>, each character gains one{" "}
                <strong>Study</strong> to spend on <strong>Trainings</strong>;
                choosing new ones or improving their existing ones. The
                three-pip limit on <strong>Trainings</strong> only applies
                during character creation, and raises to a limit of five{" "}
                <strong>Pips</strong> per <strong>Training</strong> during{" "}
                <strong>Advancement</strong>.
            </p>

            <p>
                A <strong>Station Chief</strong> may choose to take a new{" "}
                <strong>Knack</strong> instead of <strong>Study</strong> for a{" "}
                <strong>Milestone</strong>. The player should work with the GM
                to create a new <strong>Ability</strong> as outlined in{" "}
                <em>Making Your Own</em>.
            </p>

            <h4>Promotion</h4>

            <p>
                When a <strong>Station Chief</strong> dies or leaves the crew,
                their player promotes one of their <strong>Lieutenants</strong>{" "}
                to take the role. The promoted character immediately gains a{" "}
                <strong>Specialty Ability</strong> for their{" "}
                <strong>Station</strong> and becomes the{" "}
                <strong>Station Chief</strong>. The new{" "}
                <strong>Station Chief</strong> does <em>not</em> immediately
                catch up to the old character’s <strong>Studies</strong>, rather
                the player marks two <strong>Chief Training</strong> points. At
                each <strong>Milestone</strong>, the player removes one{" "}
                <strong>Chief Training</strong> point and takes an additional{" "}
                <strong>Study</strong>, catching up to where their old{" "}
                <strong>Station Chief</strong> would have been after two{" "}
                <strong>Milestones</strong>. The additional{" "}
                <strong>Study</strong> <em>cannot</em> be taken as{" "}
                <strong>Knack</strong>.
            </p>

            <p>
                After two <strong>Milestones</strong>, when the two{" "}
                <strong>Chief Training</strong> points have been spent, the
                player creates a new <strong>Lieutenant</strong> with two fewer{" "}
                <strong>Studies</strong> than their{" "}
                <strong>Station Chief</strong>.
            </p>

            <h4>Retraining</h4>

            <p>
                During downtime between missions, a player may remove one{" "}
                <strong>Study</strong> from a character and take a new one in
                its place, so long as the story supports it. Discuss it with the
                GM first.
            </p>

            <h2>The Ship</h2>

            <p>
                In the current era of Xeilao Teiga, there’s hardly such a thing
                as standardized models for ships. Ships are highly modular and
                unique, practically having personalities of their own; with
                names and stories grander than the sum of their parts.
            </p>

            <p>
                <strong>Ships</strong> are built from <strong>Modules</strong>:
                self-contained systems with their own capabilities. They are
                laid out on a grid, expanding from the{" "}
                <strong>Ship’s Core</strong>. The <strong>Ship</strong> will
                grow throughout a campaign as the crew acquires new{" "}
                <strong>Modules</strong>, and can also be reorganized given
                sufficient time at port.
            </p>

            <h3>Layout</h3>

            <p>
                A <strong>Ship</strong> is laid out on a square grid. Each{" "}
                <strong>Module</strong> occupies some width and height, and can
                be rotated as needed. Two <strong>Modules</strong> are adjacent
                if they share an edge, and all <strong>Modules</strong> must
                form a singular connected layout.
            </p>

            <p>
                A <strong>Ship</strong> has four faces, along the grid’s
                cardinal directions. A <strong>Module</strong> is{" "}
                <strong>Exposed</strong> on a face if no intact{" "}
                <strong>Module</strong> lies between it and that edge of the
                ship along its row or column. <strong>Modules</strong> that are
                not <strong>Exposed</strong> on a face, are{" "}
                <strong>Obscured</strong> on that face.
            </p>

            <p>
                Some <strong>Modules</strong> are directional, with a marked
                outside face. A <strong>Directional Module</strong> can only be
                used toward the face it points to, and only while it is{" "}
                <strong>Exposed</strong> on that face. For example, cannons
                cannot be buried within the inner workings of the ship.
            </p>

            <h4>The Core</h4>

            <p>
                Every <strong>Ship</strong> is built around its{" "}
                <strong>Core</strong>, containing its main reactor, cooling
                system, computing core, and elemental crystal housing. The{" "}
                <strong>Core</strong> can be upgraded throughout a campaign to
                provide more <strong>Resources</strong>.
            </p>

            <h3>Resources</h3>

            <p>
                Each <strong>Module</strong> can either be{" "}
                <strong>Active</strong> or <strong>Inactive</strong> at any
                given time. A <strong>Module</strong> must be{" "}
                <strong>Active</strong> to be operated. Most{" "}
                <strong>Modules</strong> have a <strong>Resource</strong> cost
                which must be met to keep them <strong>Active</strong>. Certain{" "}
                <strong>Modules</strong> provide <strong>Resources</strong>{" "}
                which can be routed to <strong>Modules</strong> to meet their
                costs. The total <strong>Resources</strong> provided by all{" "}
                <strong>Active Modules</strong> is your{" "}
                <strong>Resource</strong> budget, which the total{" "}
                <strong>Resource</strong> cost of all{" "}
                <strong>Active Modules</strong> must not exceed.{" "}
                <strong>Resources</strong> not spent cannot be stockpiled.
            </p>

            <p>
                There are five types of <strong>Resource</strong>:
            </p>

            <ul>
                <li>
                    <strong>Power</strong>, provided by the{" "}
                    <strong>Core</strong> and reactors, used by most{" "}
                    <strong>Modules</strong>
                </li>
                <li>
                    <strong>Crew</strong>, provided by quarters and limited by{" "}
                    <strong>Provisions</strong> and <strong>Morale</strong>,
                    used by <strong>Modules</strong> that need manning
                </li>
                <li>
                    <strong>Cooling</strong>, provided by the{" "}
                    <strong>Core</strong> and radiators, used by{" "}
                    <strong>Modules</strong> that run hot
                </li>
                <li>
                    <strong>Processing</strong>, provided by the{" "}
                    <strong>Core</strong> and computer modules, used for
                    scanners and analytics
                </li>
                <li>
                    <strong>Elemental</strong>, in four colors (
                    <strong>Red</strong>, <strong>Blue</strong>,{" "}
                    <strong>White</strong>, and <strong>Black</strong>),
                    provided by elemental crystals. Used by magical systems,
                    such as the warp drive
                </li>
            </ul>

            <p>
                The crew may switch <strong>Modules</strong> on or off after
                resolving <strong>Decisive Moments</strong>, so long as the{" "}
                <strong>Active</strong> <strong>Modules</strong> stay within
                budget.
            </p>

            <p>
                If a <strong>Module</strong> that provides{" "}
                <strong>Resources</strong> becomes <strong>Inactive</strong>, it
                no longer provides those <strong>Resources</strong> and the ship
                may suddenly be over budget. The crew must immediately
                deactivate <strong>Modules</strong> of their choice until it’s
                within budget again.
            </p>

            <h4>Crew</h4>

            <p>
                Unlike the other <strong>Resources</strong>, the effectiveness
                of the <strong>Crew</strong> depends on how well-fed and
                well-spirited the crew is.
            </p>

            <p>
                Two values are tracked, <strong>Provisions</strong> and{" "}
                <strong>Morale</strong>, as numbers from 0–3. A ship begins its
                journey <em>Well-stocked</em> (3) and with <em>Steady</em>{" "}
                morale (2). Each track applies its own effect, and the effects
                add together. The <em>Crew</em> provided by quarters, adjusted
                by both values, is the ship&rsquo;s{" "}
                <strong>Crew Capacity</strong>, to a minimum of zero.
            </p>

            <p>
                During a <strong>Situation</strong>, the ship has an{" "}
                <strong>Available Crew</strong> serving as its <em>Crew</em>{" "}
                budget for the <strong>Situation</strong>.{" "}
                <strong>Available Crew</strong> starts at its{" "}
                <strong>Crew Capacity</strong>. Damage to crewed{" "}
                <strong>Modules</strong> lowers it by the dice of{" "}
                <strong>Damage</strong> sustained, and <strong>Triage</strong>{" "}
                can restore it. If the <strong>Active Modules</strong> need more{" "}
                <em>Crew</em> than is available, <strong>Modules</strong> must
                be <strong>Deactivated</strong> to bring the cost back to what’s
                available. <strong>Available Crew</strong> returns to{" "}
                <strong>Crew Capacity</strong> when the{" "}
                <strong>Situation</strong> ends.
            </p>

            <table>
                <thead>
                    <tr>
                        <th> Level </th>
                        <th> Provisions </th>
                        <th> Morale </th>
                        <th> Crew Capacity Adjustment </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td> 3 </td>
                        <td>
                            {" "}
                            <em>Well-stocked</em>{" "}
                        </td>
                        <td>
                            {" "}
                            <em>High</em>{" "}
                        </td>
                        <td> +1 </td>
                    </tr>
                    <tr>
                        <td> 2 </td>
                        <td>
                            {" "}
                            <em>Adequate</em>{" "}
                        </td>
                        <td>
                            {" "}
                            <em>Steady</em>{" "}
                        </td>
                        <td> +0 </td>
                    </tr>
                    <tr>
                        <td> 1 </td>
                        <td>
                            {" "}
                            <em>Rationed</em>{" "}
                        </td>
                        <td>
                            {" "}
                            <em>Strained</em>{" "}
                        </td>
                        <td> -1 </td>
                    </tr>
                    <tr>
                        <td> 0 </td>
                        <td>
                            {" "}
                            <em>Depleted</em>{" "}
                        </td>
                        <td>
                            {" "}
                            <em>Broken</em>{" "}
                        </td>
                        <td> -3 </td>
                    </tr>
                </tbody>
            </table>

            <p>
                After each mission, <strong>Provisions</strong> and{" "}
                <strong>Morale</strong> are updated.
            </p>

            <p>
                <strong>Provisions</strong> drop one level if away from port.
                Some <strong>Modules</strong>, such as a{" "}
                <em>Hydroponics Garden</em>, can prevent the drop. Restocking at
                port returns <strong>Provisions</strong> to{" "}
                <em>Well-stocked</em>.
            </p>

            <p>
                <strong>Morale</strong> drops one level when the crew{" "}
                <strong>Abandons</strong> a <strong>Situation</strong>, when{" "}
                <strong>Provisions</strong> drop to <em>Rationed</em>, and for
                each crew member left to die or be captured. It rises one step
                with shore leave or celebrated success, and its drop can be
                prevented using recreation <strong>Modules</strong>.
            </p>

            <h3>Operation</h3>

            <p>
                Each <strong>Module</strong> has some number of{" "}
                <strong>Functions</strong>, which work similar to{" "}
                <strong>Trainings</strong>. A <strong>Function</strong> has some
                number of pips, which it can use to contribute to an{" "}
                <strong>Approach Pool</strong>. A <strong>Function</strong> may
                be used once per <strong>Decisive Moment</strong>.
            </p>

            <p>
                Using a <strong>Function</strong> requires a character on board
                to operate it, and a character uses one of their own{" "}
                <strong>Trainings</strong> to do so. The dice added are the{" "}
                <strong>Function’s</strong> pips, plus the{" "}
                <strong>Training’s</strong> pips. For example,{" "}
                <em>Blaster Array 2</em> fired by a gunner with{" "}
                <em>Marksmanship 2</em> adds four dice. An operator without a
                fitting <strong>Training</strong> may make an{" "}
                <strong>Untrained Contribution</strong> instead, using the usual
                rules. The operator’s <strong>Trainings</strong> are still spent
                once per <strong>Approach</strong>, as opposed to the{" "}
                <strong>Module’s</strong> per-<strong>Decisive Moment</strong>.
            </p>

            <p>
                Each <strong>Module</strong> falls under the purview of a{" "}
                <strong>Station</strong>. A <strong>Module</strong> can only be
                used if at least one character from its <strong>Station</strong>{" "}
                is aboard, though any character aboard may operate it.
            </p>

            <h4>Overclocking</h4>

            <p>
                At the start of a <strong>Situation</strong> and after each{" "}
                <strong>Decisive Moment</strong>,{" "}
                <strong>Active Modules</strong> that use{" "}
                <strong>Processing</strong> can be selected to be{" "}
                <strong>Overclocked</strong> until the next{" "}
                <strong>Decisive Moment</strong>. An{" "}
                <strong>Overclocked Module&rsquo;s</strong>{" "}
                <strong>Functions</strong> count as having one additional pip,
                any <strong>Overclock</strong> <strong>Abilities</strong> it has
                become available, and the <strong>Module</strong> costs one
                additional <strong>Processing</strong>. If that puts the{" "}
                <strong>Ship</strong> over budget, Engineering decides which{" "}
                <strong>Modules</strong> to deactivate.
            </p>

            <h4>Maneuvering</h4>

            <p>
                During ship-scale <strong>Situations</strong>, each ship will be
                exposed on one of its faces to each of the other ships. The GM
                sets the orientation of each ship at the start of the{" "}
                <strong>Situation</strong>. <strong>Directional Modules</strong>{" "}
                can only target <strong>Modules</strong>{" "}
                <strong>Exposed</strong> on the face of the target oriented
                toward the other ship.
            </p>

            <p>
                <strong>Turning</strong> rotates your Ship 90°, changing which
                of your faces is oriented toward each enemy.
            </p>

            <p>
                <strong>Flanking</strong> moves your ship relative to another in
                order to target another side, effectively forcing the other ship
                to turn 90°. The crew may flank an enemy by spending two{" "}
                <strong>Success Points</strong>.
            </p>

            <h3>Damage</h3>

            <p>
                The GM may spend <strong>Success Points</strong> against the
                ship to place a <strong>Damage Aspect</strong> on a{" "}
                <strong>Module</strong> <strong>Exposed</strong> to the
                attacker. <strong>Damage Aspects</strong> work exactly like{" "}
                <strong>Harm Aspects</strong>; they cost the GM one point per
                die joining the <strong>Situation Pool</strong>, they may hinder
                performance, and the crew may repair them by chipping the dice
                away or through <strong>Repairs</strong>.
            </p>

            <p>
                Each die of <strong>Damage</strong> placed on an{" "}
                <strong>Active Module</strong> that draws <em>Crew</em> lowers{" "}
                <strong>Available Crew</strong> by one, up to the <em>Crew</em>{" "}
                cost of the <strong>Module</strong>.
            </p>

            <p>
                The GM may spend <strong>Success Points</strong> to take a{" "}
                <strong>Module</strong> <strong>Offline</strong>, at a cost
                equal to its <strong>Integrity</strong> minus the dice of{" "}
                <strong>Damage</strong> already applied, to a minimum of one
                point. An <strong>Offline Module</strong> is{" "}
                <strong>Inactive</strong> and cannot be{" "}
                <strong>Activated</strong>, and it no longer{" "}
                <strong>Obscures</strong> the <strong>Modules</strong> behind
                it. It returns to service once the <strong>Situation</strong> is
                resolved and its <strong>Damage</strong> is repaired at a port.
            </p>

            <h3>Modules</h3>

            <h4>Terms</h4>

            <h5>Shielding</h5>

            <p>
                If a <strong>Module</strong> is <strong>Shielded</strong>, it is
                considered <strong>Obscured</strong> by the source of the{" "}
                <strong>Shielding</strong> for the purpose of incoming actions,
                but without blocking the requirements of{" "}
                <strong>Directional</strong>. The source of{" "}
                <strong>Shielding</strong> is considered{" "}
                <strong>Exposed</strong> if a module it is{" "}
                <strong>Shielding</strong> would be <strong>Exposed</strong>{" "}
                without it.
            </p>

            <h5>Away Support</h5>

            <p>
                If a <strong>Module</strong> provides{" "}
                <strong>Away Support</strong>, it can be used to contribute to
                an away team’s <strong>Approach</strong> from orbit or similarly
                nearby position, given proper communication channels or
                tracking.
            </p>

            <h5>Reloading</h5>

            <p>
                If a module’s <strong>Functions</strong> or{" "}
                <strong>Abilities</strong> requires <strong>Reloading</strong>,
                they can only be used once until the end of a{" "}
                <strong>Situation</strong> or until a{" "}
                <strong>Success Point</strong> is spent to reload it.
            </p>

            <h5>Overclock</h5>

            <p>
                An <strong>Ability</strong> or effect listed as “overclock” is
                only available if the <strong>Module</strong> is{" "}
                <strong>Overclocked</strong> in addition to being{" "}
                <strong>Active</strong>.
            </p>

            <h4>Building your starting ship</h4>

            <p>
                At the start of a campaign, the crew builds their ship together
                using <strong>Requisition</strong>, representing the resources,
                favors, and funding available to outfit a vessel. The crew
                begins with 20 <strong>Requisition</strong>. Every{" "}
                <strong>Module</strong> has a <strong>Requisition</strong> cost,
                and the <strong>Core</strong> is provided free.
            </p>

            <p>
                The players will work together to choose{" "}
                <strong>Modules</strong> to outfit their ship, fitting within
                their <strong>Requisition</strong> budget. Each{" "}
                <strong>Module</strong> is assigned to a{" "}
                <strong>Station</strong>, and there must be at least one{" "}
                <strong>Module</strong> with a <strong>Function</strong> for
                each <strong>Station</strong> on the <strong>Ship</strong>.
                After choosing modules, the players work together to lay them
                out into their starting configuration.
            </p>

            <h4>Standard Modules</h4>

            <h5>Command</h5>

            <h6>
                <strong>Bridge</strong> <em>(2×2, Command · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Crew</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 4
                </li>
                <li>
                    <strong>Function:</strong> <em>Command</em> 3
                </li>
                <li>
                    <strong>Knack:</strong> <em>Remote Consoles</em>. Once per{" "}
                    <strong>Decisive Moment</strong>, treat the{" "}
                    <strong>Damage</strong> applied to a crewed{" "}
                    <strong>Module</strong> as one less when adjusting{" "}
                    <strong>Available Crew</strong>.
                </li>
            </ul>

            <h6>
                <strong>Briefing Room</strong>{" "}
                <em>(1×1, Command · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Mission Briefing</em>. At the
                    start of each <strong>Approach</strong>, <em>Command</em>{" "}
                    chooses which player takes the{" "}
                    <strong>Initiative Token</strong>, rather than the GM.
                </li>
            </ul>

            <h6>
                <strong>Brig</strong> <em>(1×1, Command · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Knack:</strong> <em>Holding Cells</em>. Captured
                    opponents can be held aboard. Captured opponents cannot
                    contribute to <strong>Aspect</strong> rolls.
                </li>
            </ul>

            <h6>
                <strong>Command Uplink</strong>{" "}
                <em>(1×1, Command, Away Support · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity</strong>: 2
                </li>
                <li>
                    <strong>Function</strong>: <em>Coordination</em> 2
                </li>
                <li>
                    <strong>Knack</strong>: <em>Field Orders</em>. Once per{" "}
                    <strong>Approach</strong>, after you contribute to an away
                    team&rsquo;s <strong>Approach</strong> through this{" "}
                    <strong>Module</strong>, your next pass doesn&rsquo;t raise{" "}
                    <strong>Pressure</strong>.
                </li>
            </ul>

            <h6>
                <strong>Diplomatic Suite</strong>{" "}
                <em>(2×2, Command · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Crew</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Diplomacy</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Hospitality</em>. When a
                    negotiation is held aboard the <strong>Ship</strong>, each{" "}
                    <strong>Aspect</strong> representing the hosted party starts
                    one die smaller.
                </li>
            </ul>

            <h6>
                <strong>Tactical Plot</strong>{" "}
                <em>(1×1, Command · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
                <li>
                    <strong>Function:</strong> <em>Tactics</em> 1
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Battlefield Simulation</em>.{" "}
                    <strong>Pressure</strong> rolls use one fewer die until the
                    next <strong>Decisive Moment</strong>.
                </li>
            </ul>

            <h6>
                <strong>Wardroom</strong>{" "}
                <em>(1×2, Command · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Fresh Minds</em>. When{" "}
                    <em>Command</em> calls a <strong>Regroup</strong>, the first
                    contribution of the new <strong>Approach</strong> adds two
                    dice.
                </li>
            </ul>

            <h5>Defense</h5>

            <h6>
                <strong>Armored Plating</strong>{" "}
                <em>(1×1, Defense · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Integrity:</strong> 4
                </li>
                <li>
                    <strong>Knack:</strong> <em>Plated</em>.{" "}
                    <strong>Damage Aspects</strong> placed on this{" "}
                    <strong>Module</strong> are one die smaller.
                </li>
            </ul>

            <h6>
                <strong>Countermeasures Suite</strong>{" "}
                <em>(1×1, Defense · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Countermeasures</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Mitigation</em>. Once per{" "}
                    <strong>Approach</strong>, after the GM wins a{" "}
                    <strong>Decisive Moment</strong>, reduce their{" "}
                    <strong>Success Points</strong> by one.
                </li>
            </ul>

            <h6>
                <strong>Mine Systems</strong>{" "}
                <em>(1×1, Defense · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Processing</em>, 2 <em>Red</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Lay Mines</em>. Once per{" "}
                    <strong>Approach</strong>, you can lay mines in a small
                    region of space. You may arm or disarm these mines once per{" "}
                    <strong>Decisive Moment</strong> if <em>Mine Systems</em> is{" "}
                    <strong>Active</strong>. The mines are disarmed if{" "}
                    <em>Mine Systems</em> is taken <strong>Offline</strong>.
                    When entering a mined area, <strong>Ships</strong> and other
                    objects receive a <strong>Ticking Effect</strong>, or a
                    one-die <strong>Ticking Aspect</strong>.
                </li>
            </ul>

            <h6>
                <strong>Point-Defense Turret</strong>{" "}
                <em>(1×1, Defense · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Point Defense</em> 2
                </li>
                <li>
                    <strong>
                        Knack: <em>Defend Point</em>{" "}
                    </strong>{" "}
                    All <strong>Damage Aspects</strong> or{" "}
                    <strong>Ticking Effects</strong> placed on an adjacent{" "}
                    <strong>Module</strong> is one die smaller.
                </li>
            </ul>

            <h6>
                <strong>Signal Jammer</strong>{" "}
                <em>(1×1, Defense, Directional · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 2{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
                <li>
                    <strong>Function:</strong> <em>Jam Signal</em> 2
                </li>
            </ul>

            <h6>
                <strong>Shadow Veil</strong>{" "}
                <em>(1×2, Defense · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1{" "}
                    <em>Processing</em>, 2 <em>Black</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Veiled</em>. While this{" "}
                    <strong>Module</strong> is <strong>Active</strong>, enemies
                    cannot target the <strong>Ship</strong> until they detect
                    it. The <strong>Ship</strong> is detected when it uses a{" "}
                    <strong>Weapons</strong> <strong>Function</strong>, when
                    this <strong>Module</strong> becomes{" "}
                    <strong>Inactive</strong>, or when the GM spends two{" "}
                    <strong>Success Points</strong>.
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Silent Running</em>. The GM
                    must spend three <strong>Success Points</strong> to detect
                    the <strong>Ship</strong>, rather than two.
                </li>
            </ul>

            <h6>
                <strong>Shield Projector</strong>{" "}
                <em>(1×1, Defense · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Cooling</em>,
                    1 <em>Blue</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Shielding</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Projected Field</em>. Adjacent{" "}
                    <strong>Modules</strong> are <strong>Shielded</strong>.
                </li>
            </ul>

            <h6>
                <strong>Ward Lattice</strong>{" "}
                <em>(1×1, Defense · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>White</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Warding</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Spirit Ward</em>. Once per{" "}
                    <strong>Approach</strong>, when the GM places a{" "}
                    <strong>Damage Aspect</strong> from a magical, spiritual, or
                    elemental source on a <strong>Module</strong>, it is two
                    dice smaller.
                </li>
            </ul>

            <h5>Engineering</h5>

            <h6>
                <strong>Core</strong>{" "}
                <em>(2×2, Engineering · Free, limit 1)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 8 <em>Power</em>, 1{" "}
                    <em>Cooling</em>, 2 <em>Processing</em>, 2{" "}
                    <em>Elemental</em> (colors set when installed or
                    reorganized)
                </li>
                <li>
                    <strong>Integrity:</strong> 6
                </li>
                <li>
                    <strong>Function:</strong> <em>Maneuvering</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Pilot.</em> The{" "}
                    <strong>Core</strong> houses the ship&rsquo;s{" "}
                    <strong>Pilot</strong>. Once per Decisive Moment, the{" "}
                    <strong>Pilot</strong> may turn the Ship 90°.
                </li>
                <li>
                    There must be exactly one <strong>Core</strong> per ship.
                </li>
            </ul>

            <h6>
                <strong>Auxiliary Reactor</strong>{" "}
                <em>(1×2, Engineering · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 3 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Overcharge</em>. Once per{" "}
                    <strong>Approach</strong>, provide 2 additional{" "}
                    <strong>Power</strong> until the next{" "}
                    <strong>Decisive Moment</strong>. While overcharged, this{" "}
                    <strong>Module</strong> costs 1 <strong>Cooling</strong>.
                </li>
            </ul>

            <h6>
                <strong>Coolant Reservoir</strong>{" "}
                <em>(1×1, Engineering · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 2 <em>Cooling</em>
                </li>
                <li>
                    <strong>Cost:</strong> 1 <em>Black</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
            </ul>

            <h6>
                <strong>Crystal Housing</strong>{" "}
                <em>(1×1, Engineering · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 2 <em>Elemental</em> of any
                    colors, chosen when installed or reorganized
                </li>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
            </ul>

            <h6>
                <strong>Diagnostics Lab</strong>{" "}
                <em>(1×2, Engineering · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 2{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Diagnostics</em> 2
                </li>
                <li>
                    <strong>Feat:</strong> <em>Root Cause</em> (1 point). Remove
                    two dice from a <strong>Damage Aspect</strong> rather than
                    one.
                </li>
            </ul>

            <h6>
                <strong>Fabrication Bay</strong>{" "}
                <em>(2×2, Engineering · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Blue</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Fabrication</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Ready Tooling</em>. Before an
                    away mission, each member of the away team may take one{" "}
                    <strong>Equipment</strong> with a two-pip{" "}
                    <strong>Training</strong>, lasting until the mission ends.
                </li>
            </ul>

            <h6>
                <strong>Radiator</strong>{" "}
                <em>(1×1, Engineering · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 3 <em>Cooling</em>, only while{" "}
                    <strong>Exposed</strong>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
            </ul>

            <h6>
                <strong>Spatial Disruptor</strong>{" "}
                <em>(1×2, Engineering, Directional · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Blue</em>, 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Distort Space</em> 3
                </li>
                <li>
                    <strong>Feat:</strong> <em>Rend Space</em> (1 points). Until
                    the next <strong>Decisive Moment</strong>, you can target
                    any side of another <strong>Ship</strong> as if you were
                    there.
                </li>
            </ul>

            <h6>
                <strong>Thruster Array</strong>{" "}
                <em>(1×2, Engineering · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Thrusters</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Strafing Burn</em>. After a{" "}
                    <strong>Decisive Moment</strong> in which <em>Thrusters</em>{" "}
                    contributed, the crew may flank one enemy without spending{" "}
                    <strong>Success Points</strong>.
                </li>
            </ul>

            <h6>
                <strong>Warp Drive</strong>{" "}
                <em>(2×2, Engineering · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 2 <em>Cooling</em>,
                    1 <em>Blue</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 4
                </li>
                <li>
                    <strong>Function:</strong> <em>Warp</em> 2
                </li>
                <li>
                    <strong>Feat:</strong> <em>Emergency Jump</em> (3 points).
                    The <strong>Ship</strong> leaves the{" "}
                    <strong>Situation</strong> immediately. Leaving counts as{" "}
                    <strong>Abandoning</strong> it.
                </li>
            </ul>

            <h5>Ops</h5>

            <h6>
                <strong>Astronomy Lab</strong>{" "}
                <em>(2×2, Ops · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 2{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Astronomy</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Stellar Cartography</em>.{" "}
                    <strong>Aspects</strong> representing the surrounding space,
                    such as asteroid fields, gravity wells, and stellar weather,
                    can&rsquo;t be <strong>Hidden</strong> from the crew, and
                    their <strong>Snatch Triggers</strong> are always known.
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Favorable Terrain</em>. Once
                    per <strong>Approach</strong>, choose an{" "}
                    <strong>Aspect</strong> representing the surrounding space.
                    For the next <strong>Decisive Moment</strong>, its dice join
                    the <strong>Approach Pool</strong> instead of the{" "}
                    <strong>Situation Pool</strong>.
                </li>
            </ul>

            <h6>
                <strong>Broad-spectrum Comms</strong>{" "}
                <em>(1×1, Ops, Away Support · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Signal Intercept</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Decrypt</em>. Once per{" "}
                    <strong>Approach</strong>, ask the GM one question about a
                    piece of information a target <strong>Ship</strong> holds.
                    They answer truthfully.
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Brute Force</em>.{" "}
                    <em>Decrypt</em> may be used once per{" "}
                    <strong>Decisive Moment</strong>, rather than once per{" "}
                    <strong>Approach</strong>.
                </li>
            </ul>

            <h6>
                <strong>Comms Relay</strong> <em>(1×1, Ops · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Boosted Signal</em>.
                    Contributions made through <strong>Away Support</strong> add
                    one extra die, and <strong>Away Support</strong> reaches
                    anywhere in the same star system rather than only from
                    orbit.
                </li>
            </ul>

            <h6>
                <strong>Computing Cluster</strong>{" "}
                <em>(1×1, Ops · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 3 <em>Processing</em>
                </li>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
            </ul>

            <h6>
                <strong>Pod Launcher</strong>{" "}
                <em>(1×2, Ops, Away Support, Directional · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Crew</em>, 2{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Launch Pods</em>. Launch an
                    analytics pod to the surface of a planet you’re orbiting, or
                    — with the aid of a <em>Warp Drive</em> — to a target star
                    system. You can read a broad array of data from the target
                    once the pod arrives. Requires <strong>Reloading</strong>.
                </li>
            </ul>

            <h6>
                <strong>Sensor Array</strong>{" "}
                <em>(1×1, Ops, Away Support · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>,
                    2 <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Sensors</em> 3
                </li>
                <li>
                    <strong>Knack:</strong> <em>Analysis</em>. Once per{" "}
                    <strong>Approach</strong>, the crew may target an enemy{" "}
                    <strong>Module</strong> that is <strong>Obscured</strong>,
                    or a ship that is cloaked.
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Deep Sweep</em>.{" "}
                    <em>Analysis</em> may be used once per{" "}
                    <strong>Decisive Moment</strong>, rather than once per{" "}
                    <strong>Approach</strong>.
                </li>
            </ul>

            <h6>
                <strong>Short-Range Scanner</strong>{" "}
                <em>(1×1, Ops, Away Support · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
                <li>
                    <strong>Function:</strong> <em>Scanners</em> 2
                </li>
            </ul>

            <h5>Weapons</h5>

            <h6>
                <strong>Blaster Array</strong>{" "}
                <em>(1×1, Weapons, Directional · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Red</em>, 1 <em>Cooling</em>, 1{" "}
                    <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Blaster Array</em> 2
                </li>
            </ul>

            <h6>
                <strong>Flame Ray</strong>{" "}
                <em>(1×1, Weapons, Directional · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>,
                    1 <em>Red</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Flame Ray</em> 2
                </li>
                <li>
                    <strong>Feat:</strong> <em>Ignition</em> (1 point). Place a{" "}
                    <strong>Ticking Effect</strong>, or a one-die{" "}
                    <strong>Ticking Aspect</strong> on a <strong>Module</strong>{" "}
                    this <strong>Flame Ray</strong> fired upon.
                </li>
            </ul>

            <h6>
                <strong>Munitions Storage</strong>{" "}
                <em>(1×1, Weapons · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Knack:</strong> <em>Ready Racks</em>. Once per{" "}
                    <strong>Approach</strong>, <strong>Reload</strong> a{" "}
                    <strong>Module</strong> without spending a{" "}
                    <strong>Success Point</strong>.
                </li>
            </ul>

            <h6>
                <strong>Shadow Ray</strong>{" "}
                <em>(1×2, Weapons, Directional · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>,
                    1 <em>Black</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Shadow Ray</em> 2
                </li>
                <li>
                    <strong>Feat:</strong> <em>Suppress</em> (2 points). A
                    targeted <strong>Module</strong> is made{" "}
                    <strong>Inactive</strong> until the next{" "}
                    <strong>Decisive Moment</strong>.
                </li>
            </ul>

            <h6>
                <strong>Shuttle Bay</strong>{" "}
                <em>(1×2, Weapons, Directional · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Launch Shuttle</em>. The bay is
                    equipped with two shuttles. Each shuttle gets one{" "}
                    <strong>Function</strong> with 1 pip, chosen when the bay is
                    installed or reorganized. Once per{" "}
                    <strong>Decisive Moment</strong>, you may launch or land a
                    shuttle carrying one to eight crew and passengers.
                </li>
            </ul>

            <h6>
                <strong>Targeting Computer</strong>{" "}
                <em>(1×1, Weapons · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1{" "}
                    <em>Processing</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Fire Control</em>. Once per{" "}
                    <strong>Decisive Moment</strong>, add one die to a
                    contribution made with a <strong>Weapons</strong>{" "}
                    <strong>Function</strong>.
                </li>
                <li>
                    <strong>Overclock:</strong> <em>Predictive Targeting</em>.{" "}
                    <em>Fire Control</em> adds two dice instead of one.
                </li>
            </ul>

            <h6>
                <strong>Torpedo Launcher</strong>{" "}
                <em>(1×1, Weapons, Directional · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Cooling</em>,
                    1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Torpedoes</em> 4, requires{" "}
                    <strong>Reloading</strong>
                </li>
            </ul>

            <h6>
                <strong>Tractor Beam</strong>{" "}
                <em>(1×2, Weapons, Directional · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Crew</em>, 1{" "}
                    <em>Blue</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Tractor Beam</em> 2
                </li>
                <li>
                    <strong>Feat:</strong> <em>Hold</em> (2 points). The
                    targeted <strong>Ship</strong> or object cannot leave the{" "}
                    <strong>Situation</strong> area while this{" "}
                    <strong>Module</strong> remains <strong>Active</strong>.
                </li>
            </ul>

            <h5>Welfare</h5>

            <h6>
                <strong>Crew Quarters</strong>{" "}
                <em>(1×2, Welfare · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Provides:</strong> 4 <em>Crew</em>
                </li>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
            </ul>

            <h6>
                <strong>Emergency Bay</strong>{" "}
                <em>(1×1, Welfare · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity</strong>: 2
                </li>
                <li>
                    <strong>Function</strong>: <em>Emergency Protocols</em> 2
                </li>
            </ul>

            <h6>
                <strong>Environmental Simulator</strong>{" "}
                <em>(2×2, Welfare · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 2{" "}
                    <em>Processing</em>, 1 <em>White</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Simulation</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Rehearsal</em>. If an away team
                    rehearses a mission here beforehand, their first{" "}
                    <strong>Approach</strong> begins with two dice already in
                    the <strong>Approach Pool</strong>.
                </li>
            </ul>

            <h6>
                <strong>Galley</strong> <em>(1×1, Welfare · 1 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Comradery</em>.{" "}
                    <em>Rationed</em> <strong>Provisions</strong> don&rsquo;t
                    reduce <strong>Crew Capacity</strong>.
                </li>
            </ul>

            <h6>
                <strong>Hydroponics Garden</strong>{" "}
                <em>(2×2, Welfare · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>White</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
                <li>
                    <strong>Knack:</strong> <em>Self-sustaining</em>.{" "}
                    <strong>Provisions</strong> don&rsquo;t drop after a
                    mission.
                </li>
            </ul>

            <h6>
                <strong>Medbay</strong> <em>(1×2, Welfare · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>White</em>, 1{" "}
                    <em>Crew</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Function:</strong> <em>Medical Bay</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Triage Suite</em>. Once per{" "}
                    <strong>Approach</strong>, restore two{" "}
                    <strong>Available Crew</strong>.
                </li>
            </ul>

            <h6>
                <strong>Recreation Deck</strong>{" "}
                <em>(1×2, Welfare · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 1
                </li>
                <li>
                    <strong>Function:</strong> <em>Team Cohesion</em> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Downtime</em>. Once after each
                    mission, prevent <strong>Morale</strong> from dropping one
                    level.
                </li>
            </ul>

            <h6>
                <strong>Stasis Pods</strong>{" "}
                <em>(1×2, Welfare · 2 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 1 <em>Power</em>, 1 <em>Black</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 2
                </li>
                <li>
                    <strong>Knack:</strong> <em>Stasis</em>.{" "}
                    <strong>Out of Action</strong> characters placed in stasis
                    aboard the <strong>Ship</strong> are not lost if the crew{" "}
                    <strong>Abandons</strong> the <strong>Situation</strong>, so
                    long as the <strong>Ship</strong> itself escapes.
                </li>
            </ul>

            <h6>
                <strong>Trauma Center</strong>{" "}
                <em>(1×2, Welfare · 3 Requisition)</em>
            </h6>

            <ul>
                <li>
                    <strong>Cost:</strong> 2 <em>Power</em>, 1 <em>Crew</em>, 1{" "}
                    <em>White</em>
                </li>
                <li>
                    <strong>Integrity:</strong> 3
                </li>
                <li>
                    <strong>Function:</strong> <em>Trauma Care</em> 3
                </li>
                <li>
                    <strong>Feat:</strong> <em>Emergency Surgery</em> (2
                    points). A character aboard who is{" "}
                    <strong>Out of Action</strong> returns to action. Their{" "}
                    <strong>Harm Aspects</strong> remain.
                </li>
            </ul>

            <h4>Acquiring new modules</h4>

            <p>
                The GM will offer the crew new <strong>Modules</strong>{" "}
                throughout the campaign, roughly as often as{" "}
                <strong>Milestones</strong>. These can come either as{" "}
                <strong>Requisition</strong> to spend on standard{" "}
                <strong>Modules</strong>, or as unique modules acquired by other
                means. The <strong>Module</strong> is initially placed in tow
                until the crew has the chance to reorganize the ship at port.
            </p>

            <h3>Enemy Ships</h3>

            <p>
                Small craft and drones are ordinary <strong>Aspects</strong>.
                Larger ships are fully built out as proper{" "}
                <strong>Ships</strong>, with <strong>Modules</strong>, a layout,
                and <strong>Functions</strong>. For an enemy ship, each{" "}
                <strong>Module</strong> is an <strong>Aspect</strong> sized by
                its <strong>Integrity</strong>, and chipping it to zero takes it{" "}
                <strong>Offline</strong>. Its <strong>Functions</strong> may
                contribute to the <strong>Situation Pool</strong> once per{" "}
                <strong>Decisive Moment</strong>, adding their pips plus a crew
                rating of zero to three set by the GM.
            </p>

            <h2>Equipment</h2>
        </>
    );
}
