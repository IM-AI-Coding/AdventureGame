/*
Adventure Game
This game will be a a text-base adventure game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/

// Display the game title
console.log("Welcome to the Adventure Game!");
// Add a welcome message
console.log("Prepare yourself for an epic journey!");
console.log();

// ===========================================
// The Dragon's Quest - Text Adventure Game
// A progression-based learning project
// ===========================================

// Include readline for player input
const readline = require('readline-sync');

// Game state variables
let gameRunning = true;
let playerName = "";
let playerHealth = 100;
let playerGold = 200;  // Starting gold
let currentLocation = "village";

// Weapon damage (starts at 0 until player buys a sword)
let weaponDamage = 0;      // Base weapon damage
let monsterDamage = 10;    // Damage dealt by the monster
let monsterDefense = 5;    // Monster's defense value
let healingPotionValue = 30;  // How much health is restored
let dragonDamage = 20;    // Damage dealt by the dragon
let dragonHealth = 50;      // dragon's health

// =========================================
// START Lab: Enhanced Item System
// =========================================
// Item templates with properties
const healthPotion = {
    name: "Health Potion",
    type: "potion",
    value: 5,     // Cost in gold
    effect: 30,   // Healing amount
    description: "Restores 30 health points"
};

const sword = {
    name: "Sword",
    type: "weapon",
    value: 10,    // Cost in gold
    effect: 10,   // Damage amount
    description: "A sturdy blade for combat"
};

const steelSword = {
    name: "Steel Sword",
    type: "weapon",
    value: 20,    // Cost in gold
    effect: 20,   // Damage amount
    description: "A sturdy blade for combat"
};

const woodenShield = {
    name: "Wooden Shield",
    type: "armor",
    value: 8,    // Cost in gold
    effect: 5,   // protection amount
    description: "Reduces damage taken in combat"
};

const ironShield = {
    name: "Iron Shield",
    type: "armor",
    value: 16,    // Cost in gold
    effect: 10,   // protection amount
    description: "Reduces damage taken in combat"
};

const availableGears = [
    { ...sword },
    { ...steelSword },
    { ...woodenShield },
    { ...ironShield }
];
// Create empty inventory array (from previous lab)
let inventory = [];  // Will now store item objects instead of strings

// ===========================
// Display Functions
// Functions that show game information to the player
// ===========================

/**
 * Shows the player's current stats
 * Displays health, gold, and current location
 */
function showStatus() {
    console.log("\n=== " + playerName + "'s Status ===");
    console.log("❤️  Health: " + playerHealth);
    console.log("💰 Gold: " + playerGold);
    console.log("📍 Location: " + currentLocation);

    // Enhanced inventory display with item details
    console.log("🎒 Inventory: ");
    if (inventory.length === 0) {
        console.log("   Nothing in inventory");
    } else {
        inventory.forEach((item, index) => {
            console.log("   " + (index + 1) + ". " + item.name + " (Effect: " + item.effect + ")" + " - " + item.description);
        });
    }
}

function showItemsFromBlacksmith() {
    console.log("\n=== Blacksmith ===");
    console.log("Available gear types:");
    console.log("1: weapon");
    console.log("2: armor");

    let type = readline.question("\nEnter choice (number): ");
    let validType = isValidChoice(type, 2);
    if (validType)
    {
        if (type === "1") {
            type = "weapon";
        }else if (type === "2") {
            type = "armor"
        };
        getItemsByType(type);
    } else{
        console.log("\nInvalid choice! Please enter a valid number.");
    }
}

function getItemsByType(type) {

    console.log("\n=== Blacksmith ===");
    console.log("Available gears:");

    let selectedGear = {};

    const gear = availableGears.filter(g => g.type === type);
    for (let i = 0; i < gear.length; i++) {
        console.log((i + 1) + ": " + gear[i].name + " (" + gear[i].value + " gold)");
    }
    let item = readline.question("\nEnter choice (number): ");
    let validItem = isValidChoice(item, gear.length);

    item = Number(item);
    if (validItem)
    {
        selectedGear = {...gear[item-1]};
    } else{
        console.log("Invalid choice. Back to the blacksmith with " + playerGold + " gold.");
    }
     
    //console.log("\nSelected gear: " + selectedGear.name + " (" + selectedGear.value + " gold)");
    buyFromBlacksmith(selectedGear);
}

/**
 * Shows the current location's description and available choices
 */
function showLocation() {
    console.log("\n=== " + currentLocation.toUpperCase() + " ===");

    if (currentLocation === "village") {
        console.log("You're in a bustling village. The blacksmith and market are nearby.");


        console.log("\nWhat would you like to do?");
        console.log("1: Go to blacksmith");
        console.log("2: Go to market");
        console.log("3: Enter forest");
        console.log("4: Check status");
        console.log("5: Use item");
        console.log("6: Help");
        console.log("7: Quit game");
    } else if (currentLocation === "blacksmith") {
        console.log("The heat from the forge fills the air. Weapons and armor line the walls.");


        console.log("\nWhat would you like to do?");
        console.log("1: Buy item");
        console.log("2: Return to village");
        console.log("3: Check status");
        console.log("4: Use item");
        console.log("5: Help");
        console.log("6: Quit game");
    } else if (currentLocation === "market") {
        console.log("Merchants sell their wares from colorful stalls. A potion seller catches your eye.");


        console.log("\nWhat would you like to do?");
        console.log("1: Buy potion (" + healthPotion.value + " gold)");
        console.log("2: Return to village");
        console.log("3: Check status");
        console.log("4: Use item");
        console.log("5: Help");
        console.log("6: Quit game");
    } else if (currentLocation === "forest") {
        console.log("The forest is dark and foreboding. You hear strange noises all around you.");


        console.log("\nWhat would you like to do?");
        console.log("1: Return to village");
        console.log("2: Battle dragon");
        console.log("3: Check status");
        console.log("4: Use item");
        console.log("5: Help");
        console.log("6: Quit game");
    }
}

// ===========================
// Combat Functions
// Functions that handle battles and health
// ===========================

/**
 * Checks if player has an item of specified type
 * @param {string} type The type of item to check for
 * @returns {boolean} True if player has the item type
 */
function hasItemType(type) {
    return inventory.some(item => item.type === type);
}

/**
 * Checks if the player has equipment suitable for fighting the dragon
 * @returns {boolean} true if the player has a steel sword and armor
 */
function hasGoodEquipment() {
    let weapon = findBestItem("weapon");
    let hasBestSword = inventory.some(item => item.name === weapon.name);
    return hasBestSword && hasItemType("armor");
}

/**
 * Finds the strongest item of a specified type
 * @param {string} type The item type to find
 * @returns {object|null} The matching item with the highest effect, or null
 */
function findBestItem(type) {
    let matchingItems = inventory.filter(item => item.type === type);

    if (matchingItems.length === 0) {
        return null;
    }

    return matchingItems.reduce((bestItem, item) => {
        return item.effect > bestItem.effect ? item : bestItem;
    });
}

/**
 * Handles monster battles
 * Checks if player has weapon and manages combat results
 * @returns {boolean} true if player wins, false if they retreat
 */
function handleCombat(isDragon = false) {
    if (isDragon){
        return handleDragonBattle();
    } else{
        let weapon = findBestItem("weapon");
        let armor = findBestItem("armor");
        let monsterHealth = 5;     // Monster's health

        if (weapon) {
            let damageToMonster = Math.max(weapon.effect - monsterDefense, 1);
            monsterHealth -= damageToMonster;
            console.log("You attack with your " + weapon.name + "!");
            console.log("You deal " + damageToMonster + " damage!");

            if (monsterHealth <= 0) {
                playerGold += 10;
                console.log("\nThe monster is defeated! You found 10 gold!");
                console.log("Your health is now: " + playerHealth);
                console.log("Gold remaining: " + playerGold);
                return true;
            }

            console.log("The monster strikes back!");
            if (armor === null) {
                console.log("You have no armor to protect yourself!");
            } else {
                console.log("You protect yourself with your " + armor.name + "!");
                console.log("Your armor absorbs " + armor.effect + " damage!");
            }
            let damageToPlayer = Math.max(monsterDamage - (armor ? armor.effect : 0), 1);
            updateHealth(-damageToPlayer);
            return true;
        } else {
            console.log("Without a weapon, you must retreat!");
            updateHealth(-20);
            return false;
        }
    }
}

/**
 * Handles the dragon encounter using the player's best weapon
 * @returns {boolean} true if the dragon is defeated
 */
function handleDragonBattle() {
    let weapon = findBestItem("weapon");
    let armor = findBestItem("armor");

    if (!weapon) {
        console.log("\nThe dragon guards the mountain pass!");
        console.log("You need a weapon to challenge it.");
        updateHealth(-30);
        return false;
    }

    if (hasGoodEquipment()) {
        console.log("\nYou have the right equipment for this battle!");
    }else {
        console.log("\nYou have a weapon, but your equipment is not optimal for this battle.");
        return false;
    }

    let potion = findBestItem("potion");
    if (potion && playerHealth <= 50) {
        console.log("\nYou use your " + potion.name + " before the battle!");
        updateHealth(potion.effect);
        inventory.splice(inventory.indexOf(potion), 1);
    }

    let damage = Math.max(weapon.effect - 5, 10);
    dragonHealth -= damage;
    console.log("\nYou charge at the dragon with your " + weapon.name + "!");
    console.log("The dragon takes " + damage + " damage. Dragon health: " + dragonHealth);

    if (dragonHealth <= 0) {
        console.log("\nThe dragon is defeated! The kingdom is safe!");
        playerGold += 100;
        console.log("You earned 100 gold!");
        console.log("Your health is now: " + playerHealth);
        console.log("Gold remaining: " + playerGold);
        gameRunning = false;
        return true;
    }

    console.log("The dragon strikes back!");
    console.log("You protect yourself with your " + armor.name + "!");
    let damageToPlayer = Math.max(dragonDamage - armor.effect, 1);
    console.log("Your armor absorbs " + armor.effect + " damage!");
    updateHealth(-damageToPlayer);
    return false;
}

/**
 * Updates player health, keeping it between 0 and 100
 * @param {number} amount Amount to change health by (positive for healing, negative for damage)
 * @returns {number} The new health value
 */
function updateHealth(amount) {
    playerHealth += amount;

    if (playerHealth > 100) {
        playerHealth = 100;
        console.log("You're at full health!");
    }
    if (playerHealth < 0) {
        playerHealth = 0;
        console.log("You're gravely wounded!");
    }

    console.log("Health is now: " + playerHealth);
    return playerHealth;
}

// ===========================
// Item Functions
// Functions that handle item usage and inventory
// ===========================

/**
 * Handles using items like potions
 * @returns {boolean} true if item was used successfully, false if not
 */
function useItem() {
    if (inventory.length === 0) {
        console.log("\nYou have no items!");
        return false;
    }

    console.log("\n=== Inventory ===");
    inventory.forEach((item, index) => {
        console.log((index + 1) + ". " + item.name);
    });

    let choice = readline.question("Use which item? (number or 'cancel'): ");
    if (choice === 'cancel') return false;

    let index = parseInt(choice) - 1;
    if (index >= 0 && index < inventory.length) {
        let item = inventory[index];

        if (item.type === "potion") {
            console.log("\nYou drink the " + item.name + ".");
            updateHealth(item.effect);
            inventory.splice(index, 1);
            console.log("Health restored to: " + playerHealth);
            return true;
        } else if (item.type === "weapon") {
            console.log("\nYou ready your " + item.name + " for battle.");
            return true;
        }
    } else {
        console.log("\nInvalid item number!");
    }
    return false;
}

/**
 * Displays the player's inventory
 */
function checkInventory() {
    console.log("\n=== INVENTORY ===");
    if (inventory.length === 0) {
        console.log("Your inventory is empty!");
        return;
    }

    // Display all inventory items with numbers and descriptions
    inventory.forEach((item, index) => {
        console.log((index + 1) + ". " + item.name + " - " + item.description);
    });
}

// ===========================
// Shopping Functions
// Functions that handle buying items
// ===========================

/**
 * Handles purchasing items at the blacksmith
 */
function buyFromBlacksmith(gear) {
    if (playerGold >= gear.value) {
        if (gear.type === "sword") {
            console.log("\nBlacksmith: 'A fine blade for a brave adventurer!'");
        } else if (gear.type === "shield") {
            console.log("\nBlacksmith: 'This shield will protect you in battle!'");
        }

        let confirm = readline.question("Do you want to buy the " + gear.name + " for " + gear.value + " gold? (yes/no): ");
        if (confirm.toLowerCase() === "yes") {
            playerGold -= gear.value;

            // Add sword object to inventory instead of just the name
            inventory.push({...gear}); // Create a copy of the sword object

            console.log("You bought a " + gear.name + " for " + gear.value + " gold!");
            console.log("Gold remaining: " + playerGold);
        } else if (confirm.toLowerCase() === "no") {
            console.log("Back to the blacksmith with " + playerGold + " gold.");
        } else {
            console.log("Invalid response. Back to the blacksmith with " + playerGold + " gold.");
        }
    }
    else {
        console.log("\nBlacksmith: 'Come back when you have more gold!'");
    }
}

/**
 * Handles purchasing items at the market
 */
function buyFromMarket() {
    if (playerGold >= healthPotion.value) {
        console.log("\nMerchant: 'This potion will heal your wounds!'");
        playerGold -= healthPotion.value;

        // Add potion object to inventory instead of just the name
        inventory.push({...healthPotion}); // Create a copy of the potion object

        console.log("You bought a " + healthPotion.name + " for " + healthPotion.value + " gold!");






        console.log("Gold remaining: " + playerGold);
    } else {
        console.log("\nMerchant: 'No gold, no potion!'");
    }
}

// ===========================
// Help System
// Provides information about available commands
// ===========================

/**
 * Shows all available game commands and how to use them
 */
function showHelp() {
    console.log("\n=== AVAILABLE COMMANDS ===");

    console.log("\nMovement Commands:");
    console.log("- In the village, choose 1-3 to travel to different locations");
    console.log("- In other locations, choose the return option to go back to the village");



    console.log("\nBattle Information:");
    console.log("- You need a weapon to win battles");
    console.log("- Weapons have different damage values");
    console.log("- Monsters appear in the forest");
    console.log("- Without a weapon, you'll lose health when retreating");

    console.log("\nItem Usage:");
    console.log("- Health potions restore health based on their effect value");
    console.log("- You can buy potions at the market for " + healthPotion.value + " gold");
    console.log("- You can buy a sword at the blacksmith for " + sword.value + " gold");





    console.log("\nOther Commands:");
    console.log("- Choose the status option to see your health and gold");
    console.log("- Choose the help option to see this message again");
    console.log("- Choose the quit option to end the game");

    console.log("\nTips:");
    console.log("- Keep healing potions for dangerous areas");
    console.log("- Defeat monsters to earn gold");
    console.log("- Health can't go above 100");
}

// ===========================
// Movement Functions
// Functions that handle player movement
// ===========================

/**
 * Handles movement between locations
 * @param {number} choiceNum The chosen option number
 * @returns {boolean} True if movement was successful
 */
function move(choiceNum) {
    let validMove = false;

    if (currentLocation === "village") {
        if (choiceNum === 1) {
            currentLocation = "blacksmith";
            console.log("\nYou enter the blacksmith's shop.");
            validMove = true;
        }else if (choiceNum === 2) {
            currentLocation = "market";
            console.log("\nYou enter the market.");
            validMove = true;
        }else if (choiceNum === 3) {
            currentLocation = "forest";
            console.log("\nYou venture into the forest...");
            validMove = true;

            // Trigger combat when entering forest
            console.log("\nA monster appears!");
            if (!handleCombat()) {
                currentLocation = "village";
            }
        }
    }else if (currentLocation === "blacksmith") {
        if (choiceNum === 2) {
            currentLocation = "village";
            console.log("\nYou return to the village center.");
            validMove = true;
        }
    }else if (currentLocation === "market") {
        if (choiceNum === 2) {
            currentLocation = "village";
            console.log("\nYou return to the village center.");
            validMove = true;
        }
    }else if (currentLocation === "forest") {
        if (choiceNum === 1) {
            currentLocation = "village";
            console.log("\nYou hurry back to the safety of the village.");
            validMove = true;
        }
    }

    return validMove;
}

// ===========================
// Input Validation
// Functions that validate player input
// ===========================

/**
 * Validates if a choice number is within valid range
 * @param {string} input The user input to validate
 * @param {number} max The maximum valid choice number
 * @returns {boolean} True if choice is valid
 */
function isValidChoice(input, max) {
    if (input.trim() === "") return false;
    let num = Number(input);
    return Number.isInteger(num) && num >= 1 && num <= max;
}

// ===========================
// Main Game Loop
// Controls the flow of the game
// ===========================

if (require.main === module){
console.log("=================================");
console.log("       The Dragon's Quest        ");
console.log("=================================");
console.log("\nYour quest: Defeat the dragon in the mountains!");

// Get player's name
playerName = readline.question("\nWhat is your name, brave adventurer? ");
console.log("\nWelcome, " + playerName + "!");
console.log("You start with " + playerGold + " gold.");

while (gameRunning) {
    // Show current location and choices
    showLocation();

    // Get and validate player choice
    let validChoice = false;
    while (!validChoice) {
        try {
            let choice = readline.question("\nEnter choice (number): ");

            // Check for empty input
            if (choice.trim() === "") {
                throw "Please enter a number!";
            }

            // Convert to number and check if it's a valid whole number
            let choiceNum = Number(choice);
            if (!Number.isInteger(choiceNum)) {
                throw "That's not a whole number! Please enter a number.";
            }

            // Handle choices based on location
            if (currentLocation === "village") {
                if (choiceNum < 1 || choiceNum > 7) {
                    throw "Please enter a number between 1 and 7.";
                }

                validChoice = true;

                if (choiceNum <= 3) {
                    move(choiceNum);
                }else if (choiceNum === 4) {
                    showStatus();
                }else if (choiceNum === 5) {
                    useItem();
                }else if (choiceNum === 6) {
                    showHelp();
                }else if (choiceNum === 7) {
                    gameRunning = false;
                    console.log("\nThanks for playing!");
                }
            }else if (currentLocation === "blacksmith") {
                if (choiceNum < 1 || choiceNum > 6) {
                    throw "Please enter a number between 1 and 6.";
                }

                validChoice = true;

                if (choiceNum === 1) {
                    showItemsFromBlacksmith();
                }else if (choiceNum === 2) {
                    move(choiceNum);
                }else if (choiceNum === 3) {
                    showStatus();
                }else if (choiceNum === 4) {
                    useItem();
                }else if (choiceNum === 5) {
                    showHelp();
                }else if (choiceNum === 6) {
                    gameRunning = false;
                    console.log("\nThanks for playing!");
                }
            }else if (currentLocation === "market") {
                if (choiceNum < 1 || choiceNum > 6) {
                    throw "Please enter a number between 1 and 6.";
                }

                validChoice = true;

                if (choiceNum === 1) {
                    buyFromMarket();
                }else if (choiceNum === 2) {
                    move(choiceNum);
                }else if (choiceNum === 3) {
                    showStatus();
                }else if (choiceNum === 4) {
                    useItem();
                }else if (choiceNum === 5) {
                    showHelp();
                }else if (choiceNum === 6) {
                    gameRunning = false;
                    console.log("\nThanks for playing!");
                }
            }else if (currentLocation === "forest") {
                if (choiceNum < 1 || choiceNum > 6) {
                    throw "Please enter a number between 1 and 6.";
                }

                validChoice = true;

                if (choiceNum === 1) {
                    move(choiceNum);
                }else if (choiceNum === 2) {
                    handleCombat(isDragon = true);
                }else if (choiceNum === 3) {
                    showStatus();
                }else if (choiceNum === 4) {
                    useItem();
                }else if (choiceNum === 5) {
                    showHelp();
                }else if (choiceNum === 6) {
                    gameRunning = false;
                    console.log("\nThanks for playing!");
                }
            }
        } catch (error) {
            console.log("\nError: " + error);
            console.log("Please try again!");
        }
    }

    // Check if player died
    if (playerHealth <= 0) {
        console.log("\nGame Over! Your health reached 0!");
        gameRunning = false;
    }
}
}

// =========================================
// END Lab: Enhanced Item System
// =========================================