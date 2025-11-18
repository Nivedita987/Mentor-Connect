document.getElementById("mentorForm").addEventListener("submit", function (e) {
    e.preventDefault(); // Prevent default form submission

    // Collect form data
    const fullName = document.getElementById("fullName").value;
    const profilePhoto = document.getElementById("profilePhoto").files[0];
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const location = document.getElementById("location").value;
    const linkedin = document.getElementById("linkedin").value;
    const title = document.getElementById("title").value;
    const company = document.getElementById("company").value;
    const experience = document.getElementById("experience").value;
    const skills = document.getElementById("skills").value;
    const languages = document.getElementById("languages").value;

    // Create profile object
    const profile = {
        fullName,
        profilePhoto: profilePhoto ? URL.createObjectURL(profilePhoto) : null, // Save image as URL
        email,
        phone,
        location,
        linkedin,
        title,
        company,
        experience,
        skills,
        languages,
    };

    // Save profile to localStorage
    const savedProfiles = JSON.parse(localStorage.getItem("profiles")) || [];
    savedProfiles.push(profile);
    localStorage.setItem("profiles", JSON.stringify(savedProfiles));

    // Redirect to profile display page
    window.location.href = "profileDisplay.html";
});
