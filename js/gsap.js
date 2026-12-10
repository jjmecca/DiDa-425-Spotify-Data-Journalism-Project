//initial
gsap.set("#info", { opacity: 0, x: 20 });

ScrollTrigger.batch("#info", {
start: "top 100%",
end: "bottom",
onEnter: batch => {
    gsap.to(batch, {
    opacity: 1,
    x: 0,
    duration: 1.5,
    stagger: 0.1,
    overwrite: true
    });
},
onEnterBack: batch => {
    gsap.to(batch, {
    opacity: 1,
    x: 0,
    duration: 1.5,
    stagger: 0.1,
    overwrite: true
    });
},
onLeaveBack: batch => {
    gsap.to(batch, {
    opacity: 0,
    x: 20,
    duration: 1.5,
    stagger: 0.1,
    overwrite: true
    });
}
});

var scrollSpy = new bootstrap.ScrollSpy(document.body, {
target: '#navbar'
});

const imgElement = document.getElementById('map1');
const container = document.getElementById('mapTitle');
const desc = document.getElementById('mapDesc');

gsap.from([imgElement,container], {
    x: -60,
    opacity: 0, 
    duration: 2, 
    scrollTrigger: {
    trigger: "#map1", 
    start: "top 80%", // Start
    end: "bottom 50%",
    toggleActions: "restart none none none",
    },
});
let pop = false;

const popButton = document.getElementById('switchPop');

function switchPop() {

    // img and left container animation
    gsap.to([imgElement,container], {
        opacity: 0,
        duration: 0.8,
        x: -40,
        overwrite: true,
        onComplete: () => {
        const pop2 = 'img/popularity2.png';
        const pop1 = 'img/popularity1.png';

        container.innerHTML = pop ? 'Popularity' : 'Popularity';
        imgElement.src = pop ? pop1 : pop2;
        pop = !pop;

        gsap.fromTo([imgElement,container],
            { opacity: 0, x: -60},
            { opacity: 1, x: 0, duration: 1, overwrite: true }
        );
        }
    });


    // right column animation
    newDescHTML1 = `
            <h1><strong>By Keyword</strong></h1>
            <p>The bar chart compares the ratio of songs with above-average popularity to those with below-average popularity for each keyword. The dashed vertical line at 1 represents an equal number of songs above and below average popularity. Ratios greater than 1 indicate more above-average popularity songs, while ratios below 1 indicate more below-average popularity songs.</p>
    `;
    newDescHTML2 = `
            <h1><strong>By Attribute</strong></h1>
            <p>The bar chart displays the Spearman correlation between each musical attribute and song popularity. Positive values indicate that higher values of an attribute tend to be associated with higher popularity, while negative values indicate the opposite. Values closer to zero represent weaker relationships.</p><br>
    `;
    const newDescHTML = pop ? newDescHTML1 : newDescHTML2;

    gsap.to([desc,popButton], {
        opacity: 0,
        duration: 0.8,
        x: 20,
        onComplete: () => {
            desc.innerHTML = newDescHTML;
            
            popButton.textContent = pop ? 'View by Keyword' : 'View by Attribute';

            gsap.fromTo([desc,popButton],
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, duration: 1 }
            );
        }
    });
}


let showingUnique = false; // Initial graph is Total

const imgElement5 = document.getElementById('img5');
const desc5 = document.getElementById('desc5');
const topButton = document.getElementById('switchTop');

function switchTop() {

    showingUnique = !showingUnique;

    // Determine which graph to display
    const newImage = showingUnique
        ? 'img/topunique.png'
        : 'img/toptotal.png';

    // Left column animation
    gsap.to(imgElement5, {
        opacity: 0,
        duration: 0.8,
        x: -40,
        overwrite: true,
        onComplete: () => {

            imgElement5.src = newImage;

            gsap.fromTo(imgElement5,
                { opacity: 0, x: -60 },
                { opacity: 1, x: 0, duration: 1, overwrite: true }
            );
        }
    });

    // Right column descriptions
    const newDescHTML = showingUnique
        ? `
            <h1><strong>By Unique Songs</strong></h1>
            <p>This graph highlights the artists with the greatest number of unique tracks across playlists. Unlike total song counts, repeated appearances of the same track are only counted once, showing which artists have the widest variety of individual songs represented in the dataset.</p>
        `
        : `
            <h1><strong>By Total Songs</strong></h1>
            <p>This graph displays the artists whose songs appear most frequently across all playlists, counting every occurrence. Higher totals indicate that an artist's songs appear more often throughout the dataset, including repeated appearances of the same track across different playlists.</p>
        `;

    gsap.to([desc5, topButton], {
        opacity: 0,
        duration: 0.8,
        x: 20,
        overwrite: true,
        onComplete: () => {

            desc5.innerHTML = newDescHTML;

            topButton.textContent = showingUnique
                ? 'View by Total Songs'
                : 'View by Unique Songs';

            gsap.fromTo([desc5, topButton],
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, duration: 1, overwrite: true }
            );
        }
    });
}

gsap.from([document.getElementById('section1-content')], {
    x: -60,
    opacity: 0, 
    duration: 2, 
    scrollTrigger: {
    trigger: "#Section1", 
    start: "top 80%", // Start
    end: "bottom 50%",
    toggleActions: "restart none none none",
    },
});

gsap.from([document.getElementById('section2-content')], {
    x: -60,
    opacity: 0, 
    duration: 2, 
    scrollTrigger: {
    trigger: "#Section2", 
    start: "top 80%", // Start
    end: "bottom 50%",
    toggleActions: "restart none none none",
    },
});

gsap.from([document.getElementById('section4-content')], {
    x: -60,
    opacity: 0, 
    duration: 2, 
    scrollTrigger: {
    trigger: "#Section4", 
    start: "top 80%", // Start
    end: "bottom 50%",
    toggleActions: "restart none none none",
    },
});

gsap.from([document.getElementById('section5-content')], {
    x: -60,
    opacity: 0, 
    duration: 2, 
    scrollTrigger: {
    trigger: "#Section5", 
    start: "top 80%", // Start
    end: "bottom 50%",
    toggleActions: "restart none none none",
    },
});

let cluster = 0;

const cluster1 = `<img src="img/cluster2.png" class="img-fluid mx-2"><br><br><br>`;

const cluster2 = `<div style="min-height:100%" id="datawrapper-vis-l3Zd4">
    <iframe src="https://datawrapper.dwcdn.net/l3Zd4/"
        style="width:100%; height:600px; border:0;"
        title="Scatter Plot"></iframe>
</div>`;

const cluster3 = `<img src="img/cluster3.png" class="img-fluid mx-2"><br><br><br><br>`;

const visuals = [cluster2, cluster1, cluster3];

const descriptions = [
    `The scatterplot shows the energy and valence of every track within the dataset. The average for each key word is highlighted in red. The trend between the two variables are extremely linear and there are distinct groups that form.`,
    `The table shows the distribution among the three clusters from each key word. Displaying trends in how songs from the same keyword tend to also fall in the same cluster. The same three groups as the energy vs valence graph are present here.`,
    `The heatmap shows the characteristics of each centroid. Showing how many standard deviations above or below the mean for each attribute each cluster is. <br><br>`
];

const labels = ["View Table", "View Heatmap", "View Scatterplot"];

function switchCluster() {
    cluster = (cluster + 1) % 3;

    // Left column animation
    gsap.to("#section2-content", {
        opacity: 0,
        duration: 0.8,
        x: -40,
        overwrite: true,
        onComplete: () => {
            document.getElementById("clusterVisual").innerHTML = visuals[cluster];

            gsap.fromTo("#section2-content",
                { opacity: 0, x: -60 },
                { opacity: 1, x: 0, duration: 1, overwrite: true }
            );
        }
    });

    // Right column animation
    gsap.to("#info2", {
        opacity: 0,
        duration: 0.8,
        x: 20,
        overwrite: true,
        onComplete: () => {
            document.getElementById("desc2").innerHTML = descriptions[cluster];
            document.getElementById("clusterButton").textContent = labels[cluster];

            gsap.fromTo("#info2",
                { opacity: 0, x: 20 },
                { opacity: 1, x: 0, duration: 1 }
            );
        }
    });
}

// attribute dropdown

document.querySelectorAll("#attribute1 .dropdown-item").forEach(item => {
    item.addEventListener("click", function(e) {
        e.preventDefault();

        document.getElementById("distribution_img").src = this.dataset.img;
        document.getElementById("attribute").textContent = this.textContent;
    });
});

var scrollSpy = new bootstrap.ScrollSpy(document.body, {
target: '#navbar'
});