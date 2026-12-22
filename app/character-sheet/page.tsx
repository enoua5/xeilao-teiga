import { Stack } from "@mantine/core";
import styles from "./page.module.css";

function SkillCategoryRow({ name }: { name: string }) {
    const name_key = name.toLowerCase();

    return (
        <tr>
            <th scope="row">{name}</th>
            <td>
                <input type="number" name={name_key + "-skill-count"} />
            </td>
            <td>
                <input type="checkbox" name={name_key + "-used"} />
            </td>
        </tr>
    );
}

function HarmItem({ index }: { index: number }) {
    return (
        <div>
            <input type="checkbox" className={styles["pip"]} name={`harm-${index}-die-0`} />
            <input type="checkbox" className={styles["pip"]} name={`harm-${index}-die-1`} />
            <input type="checkbox" className={styles["pip"]} name={`harm-${index}-die-2`} />
            <input type="checkbox" className={styles["pip"]} name={`harm-${index}-die-3`} />
            <input type="checkbox" className={styles["pip"]} name={`harm-${index}-die-4`} />
            <input type="text" name={`harm-name-${index}`} />
            <input type="text" name={`harm-effect-${index}`} />
        </div>
    );
}

function BasicInformation() {
    return (
        <>
            <label>
                Name
                <input type="text" name="name" />
            </label>
            <div className={styles["row"]}>
                <label>
                    Chief
                    <input type="radio" name="rank" value="chief" />
                </label>
                <label>
                    Lieutenant
                    <input type="radio" name="rank" value="lieutenant" />
                </label>
            </div>
            <label>
                Station
                <input type="text" name="station" />
            </label>
            <label>
                Species
                <input type="text" name="species" />
            </label>
            <label>
                Subspecies
                <input type="text" name="subspecies" />
            </label>
        </>
    );
}

function SkillCategorySection() {
    return (
        <>
            <h2>Skill Categories</h2>
            <table id={styles["category-list"]}>
                <thead>
                    <tr>
                        <th></th>
                        <th scope="col">Trainings</th>
                        <th scope="col">Used</th>
                    </tr>
                </thead>
                <tbody>
                    <SkillCategoryRow name="Body" />
                    <SkillCategoryRow name="Machines" />
                    <SkillCategoryRow name="People" />
                    <SkillCategoryRow name="Knowledge" />
                    <SkillCategoryRow name="Medicine" />
                    <SkillCategoryRow name="Magic" />
                    <SkillCategoryRow name="Attunment" />
                </tbody>
            </table>
            <p className={styles["aside"]}>
                Unskilled Contribution = # of Trainings in category
            </p>
        </>
    );
}

function HarmSection() {
    return (
        <>
            <h2>Harm</h2>
            <label>
                Out of Action
                <input type="checkbox" name="out-of-action" />
            </label>

            <hr />

            <HarmItem index={0} />

            <hr />

            <HarmItem index={1} />

            <hr />

            <HarmItem index={2} />
        </>
    );
}

function NotesSection() {
    return (
        <>
            <h2>Notes</h2>
            <textarea rows={6} name="notes"></textarea>
        </>
    );
}

function Sidebar() {
    return (
        <div id={styles["sidebar"]}>
            <BasicInformation />
            <SkillCategorySection />
            <HarmSection />
            <NotesSection />
        </div>
    );
}

function TrainingRow({ index }: { index: number }) {
    return (
        <>
            <tr>
                <td>
                    <input type="text" name={`training-${index}-category`} style={{ width: "10ch" }} />
                </td>
                <td>
                    <input type="text" name={`training-${index}-temperament`} style={{ width: "15ch" }} />
                </td>
                <td>
                    <input type="text" name={`training-${index}-training`} style={{ width: "15ch" }} />
                </td>
                <td>
                    <input type="checkbox" className={styles["pip"]} name={`training-${index}-pip-0`} />
                    <input type="checkbox" className={styles["pip"]} name={`training-${index}-pip-1`} />
                    <input type="checkbox" className={styles["pip"]} name={`training-${index}-pip-2`} />
                    <input type="checkbox" className={styles["pip"]} name={`training-${index}-pip-3`} />
                    <input type="checkbox" className={styles["pip"]} name={`training-${index}-pip-4`} />
                </td>
                <td>
                    <input type="checkbox" name={`training-${index}-used`} />
                </td>
            </tr>
        </>
    );
}

function TrainingsSection() {
    return (
        <div>
            <h2>Trainings</h2>

            <table id={styles["training-list"]}>
                <thead>
                    <tr>
                        <th scope="col">Category</th>
                        <th scope="col">Temperament</th>
                        <th scope="col">Training</th>
                        <th scope="col">Dice</th>
                        <th scope="col">Used</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        new Array(13).fill(0).map((_, index) => (
                            <TrainingRow key={index} index={index} />
                        ))
                    }
                </tbody>
            </table>
        </div>
    );
}

function AbilityRow({
    source
}: {
    source: string
}) {
    const source_key = source.toLowerCase();

    return (
        <tr>
            <td style={{ width: "15ch", verticalAlign: "bottom" }}>
                {
                    source_key.startsWith("other") ?
                        <input type="text" name={`ability-source-${source_key}`} style={{ width: "15ch" }} /> :
                        <p style={{ fontWeight: "bold" }}>{source}</p>
                }
            </td>
            <td>
                <textarea
                    className={styles["lined"]}
                    rows={2}
                    name={`ability-effect-${source_key}`}
                />
            </td>
            <td style={{ textAlign: "center", width: "5ch" }}>
                <input type="number" name={`ability-cost-${source_key}`} /> 
            </td>
        </tr>
    )
}

function AbilitiesSection() {
    return (
        <div>
            <h2>Abilities</h2>

            <table id={styles["training-list"]}>
                <thead>
                    <tr>
                        <th scope="col">Source</th>
                        <th scope="col">Ability</th>
                        <th scope="col" style={{ textAlign: "center" }}>Cost</th>
                    </tr>
                </thead>
                <tbody>
                    <AbilityRow source="Species" />
                    <AbilityRow source="Subspecies" />
                    <AbilityRow source="Station" />
                    <AbilityRow source="Specialty" />
                    <AbilityRow source="Other-1" />
                    <AbilityRow source="Other-2" />
                </tbody>
            </table>
        </div>
    );
}

function EquipmentSection() {
    return (
        <div style={{
            display: "flex",
            flexDirection: "column",
            gap: "0.5rem",
        }}>
            <h2>Equipment</h2>
            <div className={styles["row"]}>
                <label>
                    Item
                    <input type="text" name="item-name" />
                </label>
                <label>
                    Function
                    <input type="text" name="item-function" />
                </label>
                <label>
                    Dice
                    <input type="number" name="item-dice" />
                </label>
            </div>

            <label>
                Ability
                <input type="text" name="item-ability" />
            </label>
        </div>
    )
}

function ContentSection() {
    return (
        <div id={styles["content-section"]}>
            <div>
                <p className={styles["game-name"]}>
                    Dasu nai &#x02BB;iva no Xeilao Teiga
                </p>
                <h1>Service Record</h1>
            </div>

            <TrainingsSection />
            <AbilitiesSection />
            <EquipmentSection />
        </div>
    );
}

export default function CharacterSheet() {
    return (
        <Stack>
            <Stack id="print-page" className={styles["character-sheet"]}>
                <div id={styles["main-layout"]}>
                    <Sidebar />
                    <ContentSection />
                </div>
            </Stack>
        </Stack>
    );
}
