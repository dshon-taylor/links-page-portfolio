import allLinks from '../links.js';

// Helper function to clear current links (keeping the header span)
function clearLinkLists() {
    document.querySelectorAll('ul[id^="links-"]').forEach(linkList => {
        linkList.querySelectorAll('li').forEach(li => li.remove());
    });
}

// Populate links section with alphebetized link lists
function createLinkLists() {
    const linksSection = document.getElementById('links');
    for (let i = 65; i <= 90; i++) { // ASCII codes for A-Z
        const letter = String.fromCharCode(i).toLowerCase();
        const ul = document.createElement('ul');
        ul.id = `links-${letter}`;
        ul.innerHTML = `<span>${letter.toUpperCase()}</span>`;
        linksSection.appendChild(ul);
    }
}
createLinkLists();

// Populate link lists: attaches each link to the UL matching its first letter
function populateLinkLists(links) {
clearLinkLists();
links.forEach(link => {
    const linkList = document.querySelector(`#links-${link.name.charAt(0).toLowerCase()}`);
    if (linkList) {
    const li = document.createElement('li');
    if (link.linkTypes && Array.isArray(link.linkTypes) && link.linkTypes.length) {
        // Add linkTypes as classes for each applicable link
        li.innerHTML = `<a href="${link.url}" target="_blank" class="${link.linkTypes.join(' ')}">${link.name}</a>`;
    } else {
        li.innerHTML = `<a href="${link.url}" target="_blank">${link.name}</a>`;
    }
    // Add info icon if addInfo is present
    if (link.addInfo && link.addInfo.length) {
        li.innerHTML = li.innerHTML.slice(0,-4) + `<span class="info-icon" title="${link.addInfo}"></span></li>`;
    }
    linkList.appendChild(li);
    }
});

// Sort each list alphabetically after populating
document.querySelectorAll('ul[id^="links-"]').forEach(linkList => {
    const items = Array.from(linkList.querySelectorAll('li'));
    items.sort((a, b) => a.textContent.localeCompare(b.textContent));
    items.forEach(item => linkList.appendChild(item));
});

// Recreate nav links after populating
createNavLinks();
}

// Filter function to show/hide links based on selected filter & highlight active button
function filterLinks(filterGroup, event) {
    
    document.querySelectorAll('.link-filter').forEach(button => {
        button.classList.remove('active');
    });

    if (event && event.target) {
        event.target.classList.add('active');
    }

    if (filterGroup === 'all') {
        populateLinkLists(allLinks);
        return;
    }
    
    const filtered = allLinks.filter(link => {
        if (!link.linkTypes) return false;
        return link.linkTypes.includes(filterGroup);
    });

    populateLinkLists(filtered);
}

// filter buttons
const filterButtons = document.querySelectorAll('.link-filter');
filterButtons.forEach(button => {
    button.addEventListener('click', (event) => {
        const filterGroup = event.target.dataset.filter;
        filterLinks(filterGroup, event);
    });
});

// Search filter
document.getElementById('search').addEventListener('input', function(event) {
    const searchTerm = event.target.value.toLowerCase();
    const filteredLinks = allLinks.filter(link => link.name.toLowerCase().includes(searchTerm) || link.url.toLowerCase().includes(searchTerm) || link.related?.some(r => r.toLowerCase().includes(searchTerm)));
    populateLinkLists(filteredLinks);
});


// Initially display all links
populateLinkLists(allLinks);

// Set the default filter to "all"
filterLinks('all');

// Set the default filter button to active
document.querySelector('.link-filter').classList.add('active');

// Back button functionality
const backButton = document.getElementById('back-button');

backButton.addEventListener('click', () => {
    var atlasHome = "https://atlas.aplusfcu.org/";
    if (window.history.length > 1 && document.referrer.startsWith(atlasHome || "https://webapps/prod/atlas/")) {
        window.history.back();
    } else {
        window.location.href = atlasHome;
    }
});

// Create and place nav links

function createNavLinks () {
    const alphabetNav = document.getElementById('alphabet-nav');
    // Clear existing links (except the "Jump to:" span)
    const navLinks = alphabetNav.querySelectorAll('a');
    navLinks.forEach(link => link.remove());
    
    for (let i = 65; i <= 90; i++) { // ASCII codes for A-Z
        const letter = String.fromCharCode(i);
        const linkList = document.getElementById(`links-${letter.toLowerCase()}`);
        if (linkList && linkList.children.length > 1) {
            const link = document.createElement('a');
            const targetSection = linkList;
            link.textContent = letter;
            link.addEventListener('click', () => {
                targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                let lastScrollY = window.scrollY;
                let sameCount = 0;
                
                function checkScrollStop() {
                    const currentScrollY = window.scrollY;
                    if (Math.abs(currentScrollY - lastScrollY) < 1) {
                        sameCount++;
                    } else {
                        sameCount = 0;
                    }
                    lastScrollY = currentScrollY;
                    
                    // If scroll position has been stable for a few frames, assume scrolling stopped.
                    if (sameCount >= 5) {
                        // Create the highlight element
                        const highlight = document.createElement('div');
                        highlight.classList.add('highlight');
                        highlight.style.position = 'absolute';
                        
                        // Function to update highlight position relative to the document
                        function updateHighlightPosition() {
                            const rect = targetSection.getBoundingClientRect();
                            highlight.style.left = (rect.left + window.pageXOffset - 13) + 'px';
                            highlight.style.top = (rect.top + window.pageYOffset - 10) + 'px';
                            highlight.style.width = (rect.width + 26) + 'px';
                            highlight.style.height = (rect.height + 18) + 'px';
                        }
                        
                        updateHighlightPosition();
                        document.body.appendChild(highlight);
                        
                        // Update position on scroll until highlight is removed
                        window.addEventListener('scroll', updateHighlightPosition);
                        
                        setTimeout(() => {
                            window.removeEventListener('scroll', updateHighlightPosition);
                            document.body.removeChild(highlight);
                        }, 2000);
                    } else {
                        requestAnimationFrame(checkScrollStop);
                    }
                }
                
                requestAnimationFrame(checkScrollStop);
            });
            alphabetNav.appendChild(link);
        }
    }
}
