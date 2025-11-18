document.addEventListener("DOMContentLoaded", function () {
    // Load profiles from localStorage
    const savedProfiles = JSON.parse(localStorage.getItem("profiles")) || [];
    const profileContainer = document.getElementById("profileContainer");
    const searchInput = document.getElementById("searchInput");
    const searchButton = document.getElementById("searchButton");

    // Function to create and display each profile card
    function displayProfiles(profiles) {
        profileContainer.innerHTML = ""; // Clear existing profiles
        profiles.forEach((profile) => {
            const profileCard = document.createElement("div");
            profileCard.className = "profile-card";

            // Add profile image
            const profileImg = document.createElement("img");
            profileImg.src = profile.profilePhoto;
            profileImg.alt = `${profile.fullName}'s Profile Photo`;
            profileCard.appendChild(profileImg);

            // Add name
            const nameElement = document.createElement("h3");
            nameElement.textContent = profile.fullName;
            profileCard.appendChild(nameElement);

            // Add title and company
            const titleCompany = document.createElement("p");
            titleCompany.textContent = `${profile.title} at ${profile.company}`;
            profileCard.appendChild(titleCompany);

            // Add location and experience
            const locationExperience = document.createElement("p");
            locationExperience.textContent = `${profile.location}, ${profile.experience} years of experience`;
            profileCard.appendChild(locationExperience);

            // Add skills
            if (profile.skills.trim()) {
                const skillsContainer = document.createElement("div");
                skillsContainer.className = "skills";
                profile.skills.split(",").forEach((skill) => {
                    const skillSpan = document.createElement("span");
                    skillSpan.textContent = skill.trim();
                    skillsContainer.appendChild(skillSpan);
                });
                profileCard.appendChild(skillsContainer);
            }

            // Add contact and LinkedIn link
            const contact = document.createElement("p");
            contact.innerHTML = `
                <a href="mailto:${profile.email}">Email</a>
                ${profile.phone ? ` | <a href="tel:${profile.phone}">Phone</a>` : ""}
                ${profile.linkedin ? ` | <a href="${profile.linkedin}" target="_blank">LinkedIn</a>` : ""}
            `;
            profileCard.appendChild(contact);

            // Add languages
            const languagesElement = document.createElement("p");
            languagesElement.textContent = `Languages: ${profile.languages}`;
            profileCard.appendChild(languagesElement);

            profileContainer.appendChild(profileCard);
        });
    }

    // Display all profiles initially
    displayProfiles(savedProfiles);

    // Search functionality
    searchButton.addEventListener("click", function () {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredProfiles = savedProfiles.filter(profile =>
            profile.title.toLowerCase().includes(searchTerm)
        );
        displayProfiles(filteredProfiles);
    });
});
