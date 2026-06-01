const eraDatabase = {
    1: {
        date: "1940 — 1956",
        title: "First Generation Computing",
        badge: "First Generation Evolution",
        desc: "The dawn of digital evolution. Computers relied on large thermionic vacuum tubes for basic circuitry logic and magnetic drums for raw memory state. These systems required physical room structures and immense operational cooling grids.",
        logic: "Thermionic Valves",
        lang: "Machine Language (Binary System)",
        systems: "ENIAC, UNIVAC I, EDVAC"
    },
    2: {
        date: "1956 — 1963",
        title: "The Transistor Revolution",
        badge: "Second Generation Evolution",
        desc: "The development of discrete solid-state transistors transformed scaling metrics. Replacing vacuum tubes with semiconductors allowed hardware devices to shrink, work faster, and highly optimize structural efficiency thresholds.",
        logic: "Discrete Transistors",
        lang: "Assembly & Early Symbol Logic",
        systems: "IBM 7094, CDC 1604, Control Data"
    },
    3: {
        date: "1964 — 1971",
        title: "The Silicon Microchip Shift",
        badge: "Third Generation Evolution",
        desc: "The breakthrough integration of multiple transistors onto thin silicon wafers created Integrated Circuits (ICs). This evolutionary leap introduced core operating frameworks, standard monitor interfaces, and keyboards.",
        logic: "Integrated Circuit Chips (ICs)",
        lang: "High Level (Fortran, COBOL, BASIC)",
        systems: "IBM System/360, PDP-11 Line Architecture"
    },
    4: {
        date: "1971 — Present",
        title: "The Microprocessor Epoch",
        badge: "Fourth Generation Evolution",
        desc: "VLSI engineering brought the entire Central Processing Unit onto a single microscopic microchip. This milestone democratized decentralized computing power, sparking personal computing arrays and localized networking.",
        logic: "VLSI Microchips",
        lang: "Object Oriented (C++, Java, Scripting)",
        systems: "Apple Macintosh, Modern Intel/AMD Architectures"
    },
    5: {
        date: "Future Matrix & Beyond",
        title: "Quantum Nodes & AI Frameworks",
        badge: "Next-Gen Computational Evolution",
        desc: "Stepping away from traditional silicon constraints, the modern evolution branches into parallel neural processing frameworks, natural dialect synthesis, and quantum computing states executing multi-probability vectors simultaneously.",
        logic: "ULSI Hardware / Quantum Gates",
        lang: "Neural Matrices, Machine Learning Context",
        systems: "Quantum Systems, Deep Learning Superclusters"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    const menuItems = document.querySelectorAll('.nav-item');
    const showcase = document.getElementById('display-showcase');

    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            const indexId = this.getAttribute('data-target');
            
            // Handle clean structural active states
            menuItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');

            // Sync color accents
            document.body.setAttribute('data-gen', indexId);

            // Interface opacity transition shift
            showcase.style.opacity = "0.2";
            showcase.style.transform = "translateY(8px)";
            
            setTimeout(() => {
                const activeData = eraDatabase[indexId];
                
                // FIXED: Targets 'display-title' perfectly so your main heading stays untouched
                document.getElementById('display-date').innerText = activeData.date;
                document.getElementById('display-title').innerText = activeData.title;
                document.getElementById('display-badge').innerText = activeData.badge;
                document.getElementById('display-desc').innerText = activeData.desc;
                
                document.getElementById('spec-logic').innerText = activeData.logic;
                document.getElementById('spec-lang').innerText = activeData.lang;
                document.getElementById('spec-systems').innerText = activeData.systems;
                
                // Return interface stability
                showcase.style.opacity = "1";
                showcase.style.transform = "translateY(0)";
            }, 200);
        });
    });
});