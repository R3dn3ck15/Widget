/* =========================================
   Raccoon Battle Widget
   Animation mit 2 Bildern pro Bewegung
========================================= */

// =========================================
// Konstanten
// =========================================

const DEBUG = true;

const racoons = new Map();
const attackCooldown = new Map();

const ATTACK_COOLDOWN = 3000;

const container =
    document.getElementById("racoon-container");

const effectsContainer =
    document.getElementById("effects-container");

const RACOON_SIZE = 96;

const MIN_SPEED = 1.2;
const MAX_SPEED = 2.8;

const FLOOR_Y =
    window.innerHeight - 90;


// =========================================
// Animationsgeschwindigkeit
// =========================================

// Geschwindigkeit der Laufanimation
const WALK_FRAME_TIME = 180;

// Geschwindigkeit der Attack-Animation
const ATTACK_FRAME_TIME = 175;


// =========================================
// Klasse Waschbär
// =========================================

class Racoon {

    constructor(user) {

        this.user = user;

        this.speed =
            MIN_SPEED +
            Math.random() *
            (MAX_SPEED - MIN_SPEED);

        this.direction =
            Math.random() > 0.5 ? 1 : -1;

        this.x =
            Math.random() *
            (window.innerWidth - RACOON_SIZE);

        this.y = FLOOR_Y;


        // =====================================
        // Animation
        // =====================================

        this.animationTimer = null;

        this.animationFrame = 0;

        this.isAttacking = false;

        this.isDead = false;


        // =====================================
        // Waschbär erstellen
        // =====================================

        this.create();

        this.startWalkAnimation();

    }


    // =========================================
    // HTML erstellen
    // =========================================

    create() {

        this.element =
            document.createElement("div");

        this.element.className =
            "racoon";


        // Name
        this.nameTag =
            document.createElement("div");

        this.nameTag.className =
            "name-tag";

        this.nameTag.textContent =
            this.user;


        // Bild
        this.image =
            document.createElement("img");

        this.image.src =
            "assets/racoon-walk1.png";


        this.element.appendChild(
            this.nameTag
        );

        this.element.appendChild(
            this.image
        );


        container.appendChild(
            this.element
        );


        this.updateDirection();

        this.render();

    }


    // =========================================
    // Richtung aktualisieren
    // =========================================

    updateDirection() {

    if (this.direction === 1) {

        // Blickrichtung nach rechts
        this.image.style.transform =
            "scaleX(1)";

    } else {

        // Blickrichtung nach links
        this.image.style.transform =
            "scaleX(-1)";

    }

}


    // =========================================
    // Position zeichnen
    // =========================================

    render() {

        this.element.style.left =
            this.x + "px";

        this.element.style.top =
            this.y + "px";

    }


    // =========================================
    // LAUFANIMATION
    // =========================================

    startWalkAnimation() {

    // Bereits vorhandenen Timer stoppen
    this.stopAnimation();

    // Alle Laufbilder
    this.walkFrames = [
        "assets/racoon-walk4.png",
        "assets/racoon-walk3.png",
        "assets/racoon-walk2.png"
        
    ];

    this.animationFrame = 0;

    this.image.src = this.walkFrames[0];

    this.animationTimer = setInterval(() => {

        // Während eines Angriffs keine Laufanimation
        if (this.isAttacking)
            return;

        if (this.isDead)
            return;

        // Nächstes Bild
        this.animationFrame++;

        // Wieder von vorne beginnen
        if (this.animationFrame >= this.walkFrames.length) {

            this.animationFrame = 0;

        }

        this.image.src =
            this.walkFrames[this.animationFrame];

    }, WALK_FRAME_TIME);

}


    // =========================================
    // ATTACK-ANIMATION
    // =========================================

    startAttackAnimation() {

        this.isAttacking = true;


        // Laufanimation stoppen
        this.stopAnimation();


        this.animationFrame = 0;


        // Erstes Attack-Bild anzeigen

        this.image.src =
            "assets/racoon-attack1.png";
            "assets/racoon-attack2.png"


        this.animationTimer =
            setInterval(() => {


                if (this.animationFrame === 0) {

                    this.animationFrame = 1;


                    this.image.src =
                        "assets/racoon-attack2.png";

                } else {

                    this.animationFrame = 0;


                    this.image.src =
                        "assets/racoon-attack1.png";

                }


            }, ATTACK_FRAME_TIME);


    }


    // =========================================
    // Animation stoppen
    // =========================================

    stopAnimation() {

        if (this.animationTimer !== null) {

            clearInterval(
                this.animationTimer
            );

            this.animationTimer = null;

        }

    }


    // =========================================
    // Attacke beenden
    // =========================================

    stopAttackAnimation() {

        this.isAttacking = false;


        this.stopAnimation();


        // Zur Laufanimation zurückkehren

        this.image.src =
            "assets/racoon-walk1.png";


        this.startWalkAnimation();

    }


    // =========================================
    // Bewegung
    // =========================================

    update() {

        // Während der Attacke stehen bleiben

        if (this.isAttacking)
            return;


        if (this.isDead)
            return;


        this.x +=
            this.speed *
            this.direction;


        // Linker Rand

        if (this.x <= 0) {

            this.x = 0;

            this.direction = 1;

            this.updateDirection();

        }


        // Rechter Rand

        if (
            this.x >=
            window.innerWidth -
            RACOON_SIZE
        ) {

            this.x =
                window.innerWidth -
                RACOON_SIZE;

            this.direction = -1;

            this.updateDirection();

        }


        // Zufällig drehen

        if (
            Math.random() < 0.002
        ) {

            this.direction *= -1;

            this.updateDirection();

        }


        this.render();

    }


    // =========================================
    // Entfernen
    // =========================================

    remove() {

        this.stopAnimation();

        this.element.remove();

    }

}



// =========================================
// Spielschleife
// =========================================

function gameLoop() {


    racoons.forEach(
        racoon => {

            racoon.update();

        }
    );


    requestAnimationFrame(
        gameLoop
    );

}


requestAnimationFrame(
    gameLoop
);



// =========================================
// Waschbär spawnen
// =========================================

function spawnRacoon(user) {


    if (
        racoons.has(user)
    )
        return;


    racoons.set(

        user,

        new Racoon(user)

    );

}



// =========================================
// Alle löschen
// =========================================

function clearAll() {


    racoons.forEach(

        racoon => {

            racoon.remove();

        }

    );


    racoons.clear();

    attackCooldown.clear();

}



// =========================================
// ATTACK
// =========================================

function attack(attackerName) {


    // Kein Waschbär vorhanden

    if (
        !racoons.has(attackerName)
    )
        return;


    // Cooldown

    const lastAttack =
        attackCooldown.get(
            attackerName
        );


    if (

        lastAttack &&

        Date.now() -
        lastAttack <
        ATTACK_COOLDOWN

    ) {

        return;

    }


    // Gegner suchen

    const enemies = [];


    racoons.forEach(

        (racoon, owner) => {


            if (
                owner !==
                attackerName
            ) {

                enemies.push(
                    racoon
                );

            }

        }

    );


    if (
        enemies.length === 0
    )
        return;


    // Zufälliges Ziel

    const target =
        enemies[
            Math.floor(
                Math.random() *
                enemies.length
            )
        ];


    const attacker =
        racoons.get(
            attackerName
        );


    // =====================================
    // ATTACK-ANIMATION STARTEN
    // =====================================

    attacker.startAttackAnimation();


    // =====================================
    // Attacke nach 350 ms beenden
    // =====================================

    setTimeout(

        () => {

            attacker.stopAttackAnimation();

        },

        350

    );


    // =====================================
    // Treffer-Effekt
    // =====================================

    const effect =
        document.createElement("div");


    effect.className =
        "hit-effect";


    effect.style.left =
        (target.x + 8) +
        "px";


    effect.style.top =
        (target.y + 8) +
        "px";


    effectsContainer.appendChild(
        effect
    );


    setTimeout(

        () => {

            effect.remove();

        },

        350

    );


    // =====================================
    // Gegner stirbt
    // =====================================

    target.isDead = true;


    target.element.classList.add(
        "dead"
    );


    setTimeout(

        () => {

            target.remove();


            racoons.delete(
                target.user
            );

        },

        600

    );


    // =====================================
    // Cooldown speichern
    // =====================================

    attackCooldown.set(

        attackerName,

        Date.now()

    );

}



// =========================================
// StreamElements
// =========================================

window.addEventListener(

    "onEventReceived",

    function (obj) {


        if (

            obj.detail.listener !==
            "message"

        )
            return;


        const data =
            obj.detail.event.data;


        const user =
            data.displayName;


        const message =
            data.text
                .trim()
                .toLowerCase();


        // =====================================
        // !racoon
        // =====================================

        if (

            message ===
            "!racoon"

        ) {

            spawnRacoon(
                user
            );

        }


        // =====================================
        // !attack
        // =====================================

        if (

            message ===
            "!attack"

        ) {

            attack(
                user
            );

        }


        // =====================================
        // !clear
        // =====================================

        if (

            message ===
            "!clear" &&

            data.tags.badges &&

            data.tags.badges.includes(
                "broadcaster"
            )

        ) {

            clearAll();

        }


    }

);



// =========================================
// Testmodus
// =========================================

spawnRacoon("Max");
spawnRacoon("Anna");
spawnRacoon("Tom");