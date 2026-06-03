let quests = JSON.parse(localStorage.getItem("quests")) || [];

let xp = Number(localStorage.getItem("xp")) || 0;
let level = Number(localStorage.getItem("level")) || 1;

const questForm = document.getElementById("questForm");

const questContainer = document.getElementById("questContainer");
const completedQuestContainer = document.getElementById("completedQuestContainer");

const totalQuests = document.getElementById("totalQuests");
const completedQuests = document.getElementById("completedQuests");

const xpPoints = document.getElementById("xpPoints");

const playerLevel = document.getElementById("playerLevel");
const dashboardLevel = document.getElementById("dashboardLevel");

const statsTotal = document.getElementById("statsTotal");
const statsCompleted = document.getElementById("statsCompleted");
const statsXP = document.getElementById("statsXP");

const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");

function saveData() {
    localStorage.setItem("quests", JSON.stringify(quests));
    localStorage.setItem("xp", xp);
    localStorage.setItem("level", level);
}

function addXP(amount) {
    xp += amount;

    let requiredXP = level * 100;

    while (xp >= requiredXP) {
        xp -= requiredXP;
        level++;

        alert(`🎉 LEVEL UP!\nYou reached Level ${level}`);

        requiredXP = level * 100;
    }

    saveData();
}

function updateStats() {
    const completed = quests.filter(q => q.completed).length;

    totalQuests.textContent = quests.length;
    completedQuests.textContent = completed;

    xpPoints.textContent = xp;

    playerLevel.textContent = level;
    dashboardLevel.textContent = level;

    statsTotal.textContent = quests.length;
    statsCompleted.textContent = completed;
    statsXP.textContent = xp;

    let percent = 0;

    if (quests.length > 0) {
        percent = Math.round(
            (completed / quests.length) * 100
        );
    }

    progressFill.style.width = percent + "%";
    progressPercent.textContent = percent + "%";
}

function deleteQuest(id) {
    quests = quests.filter(
        quest => quest.id !== id
    );

    saveData();
    renderQuests();
}

function completeQuest(id) {
    const quest = quests.find(
        q => q.id === id
    );

    if (!quest || quest.completed) return;

    quest.completed = true;

    let rewardXP = 20;

    switch (quest.difficulty) {
        case "Easy":
            rewardXP = 20;
            break;

        case "Medium":
            rewardXP = 50;
            break;

        case "Hard":
            rewardXP = 100;
            break;

        case "Legendary":
            rewardXP = 200;
            break;
    }

    addXP(rewardXP);

    alert(`⚔ Quest Completed!\n+${rewardXP} XP`);

    saveData();
    renderQuests();
}

function createQuestCard(quest, completedSection = false) {

    const card = document.createElement("div");

    card.classList.add("quest-card");

    card.innerHTML = `
        <h3>${quest.name}</h3>

        <p>${quest.description || "No Description"}</p>

        <div class="quest-info">
            <span>⏳ ${quest.duration}</span>
            <span>🔥 ${quest.difficulty}</span>
        </div>

        <div class="progress-bar">
            <div
                class="progress-fill"
                style="width:${quest.completed ? 100 : 0}%">
            </div>
        </div>

        <br>

        ${
            !completedSection
            ?
            `<button
                onclick="completeQuest(${quest.id})"
                style="
                    background:#22c55e;
                    border:none;
                    padding:10px;
                    border-radius:10px;
                    cursor:pointer;
                    margin-right:10px;
                    font-weight:bold;
                "
            >
                Complete
            </button>`
            :
            `<button
                style="
                    background:#22c55e;
                    border:none;
                    padding:10px;
                    border-radius:10px;
                    margin-right:10px;
                    font-weight:bold;
                "
            >
                ✅ Completed
            </button>`
        }

        <button
            onclick="deleteQuest(${quest.id})"
            style="
                background:#ef4444;
                border:none;
                padding:10px;
                border-radius:10px;
                cursor:pointer;
                font-weight:bold;
            "
        >
            Delete
        </button>
    `;

    return card;
}

function renderQuests() {

    questContainer.innerHTML = "";
    completedQuestContainer.innerHTML = "";

    quests.forEach((quest) => {

        if (quest.completed) {

            completedQuestContainer.appendChild(
                createQuestCard(quest, true)
            );

        } else {

            questContainer.appendChild(
                createQuestCard(quest, false)
            );
        }

    });

    updateStats();
}

questForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const name =
        document.getElementById("questName").value;

    const description =
        document.getElementById("questDescription").value;

    const duration =
        document.getElementById("questDuration").value;

    const difficulty =
        document.getElementById("questDifficulty").value;

    if (!name || !duration || !difficulty) {

        alert("Please fill all required fields.");
        return;
    }

    const newQuest = {

        id: Date.now(),

        name,

        description,

        duration,

        difficulty,

        completed: false
    };

    quests.push(newQuest);

    saveData();

    renderQuests();

    questForm.reset();

    alert("🚀 New Quest Created!");
});

function checkAchievements() {

    const completed =
        quests.filter(
            q => q.completed
        ).length;

    if (completed === 1) {
        console.log("🏅 First Quest Completed");
    }

    if (completed === 10) {
        console.log("🔥 10 Quests Completed");
    }

    if (completed === 25) {
        console.log("⚔ Quest Warrior");
    }

    if (completed === 50) {
        console.log("👑 Quest Master");
    }
}

const navItems =
document.querySelectorAll(".nav-item");

navItems.forEach(item => {

    item.addEventListener("click", () => {

        navItems.forEach(nav => {
            nav.classList.remove("active");
        });

        item.classList.add("active");

        document
            .querySelectorAll(".page-section")
            .forEach(section => {
                section.classList.add("hidden");
            });

        document
            .getElementById(
                item.dataset.section
            )
            .classList.remove("hidden");

    });

});

renderQuests();

setInterval(() => {
    checkAchievements();
}, 5000);