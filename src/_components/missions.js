export const missions = {
    "Precision Tokens": {
        "remaining": {
            6: 50,
            5: 50,
            4: 35,
            3: 25,
            2: 15,
            1: 10,
            0: 0
        }
    },
    "Drone Survey": {
        "drone ain't touching the mat": {
            false: 0,
            true: 20
        },
        "LiDAR map flipped over, scan marker at least partly in the survey area": {
            false: 0,
            true: 10
        }
    },
    "Exploding Seeds": {
        "seeds not touching stalk": {
            0: 0,
            1: 10,
            2: 20,
            3: 30
        }
    },
    "Flip the Rock": {
        "research flag is down": {
            false: 0,
            true: 20
        },
        "(in addition to the first part) rock in original starting position": {
            false: 0,
            true: 10
        }
    },
    "Lucky Leaves (see rulebook for scoring info)": {
        "points scored": {
            0: 0,
            10: 10,
            30: 30
        }
    },
    "Reaching Roots": {
        "plant root extension": {
            "none": 0,
            "partially": 10,
            "completely": 20
        }
    },
    "Leafcutter Frenzy": {
        "number of leaves in the nest, with ant touching the nest": {
            0: 0,
            1: 10,
            2: 20,
            3: 30,
            4: 40
        }
    },
    "Humongous Fungus": {
        "fully extended": {
            false: 0,
            true: 20
        }
    },
    "Tangled": {
        "vine is touching the mat": {
            false: 0,
            true: 30
        }
    },
    "Research Platform": {
        "number of 10-point items satisfied": {
            0: 0,
            1: 10,
            2: 20,
            3: 30
        }
    },
    "Fragile Microhabitats": {
        "spider habitat in original position": {
            false: 0,
            true: 10
        },
        "snail habitat in original position": {
            false: 0,
            true: 10
        }
    },
    "Window to the Past": {
        "root cover touching the mat": {
            false: 0,
            true: 20
        }
    },
    "Forest Elder": {
        "cane raised, touching the tree": {
            false: 0,
            true: 20
        },
        "support tie around the post": {
            false: 0,
            true: 10
        }
    },
    "Keystone Species": {
        "keystone species on the restoration platform, and the young trees are raised": {
            false: 0,
            true: 30
        }
    },
    "Seeds of Renewal": {
        "# of seeds in the replantation station": {
            0: 0,
            1: 5,
            2: 10,
            3: 15,
            4: 20
        },
        "# of seeds ALSO (in addition to being in the station) touching the mat": {
            0: 0,
            1: 5,
            2: 10,
            3: 15,
            4: 20
        }
    },
    "Biocentric Architecture": {
            "the nesting canopy is raised": {
                false: 0,
                true: 10
            },
            "the garden skylight is completely in": {
                false: 0,
                true: 10
            },
            "the compost hatch is completely opened, touching the mat": {
                false: 0,
                true: 10
            },
            "environmental bonus": {
                false: 0,
                true: 10
            }
        }
}

let tempMissionsLength = 0;
Object.keys(missions).forEach((i) => {
    tempMissionsLength += Object.keys(missions[i]).length;
});

export const missionsLength = tempMissionsLength;

export function calculateScore(run) {
    let score = 0;

    for (let i of Object.keys(run)) {
        let split = i.split(" - ");
        score += missions[split[0]][split[1]][run[i]];
    }

    score += 20; // (this is for equipment inspection)

    // (this is the score without the bonuses from HF and RR)
    return score;
}