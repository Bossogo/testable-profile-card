const timeOutput = document.getElementById("user-time");
const avatarImage = document.getElementById("profile-avatar");
const avatarUrlInput = document.getElementById("avatar-url");
const avatarUrlButton = document.getElementById("apply-avatar-url");
const avatarUploadInput = document.getElementById("avatar-upload");
const avatarStatus = document.getElementById("avatar-status");

let currentObjectUrl = null;

function updateTime() {
	if (!timeOutput) {
		return;
	}

	timeOutput.textContent = String(Date.now());
}

function updateAvatarStatus(message) {
	if (avatarStatus) {
		avatarStatus.textContent = message;
	}
}

function safeSetAvatar(src, statusMessage) {
	if (!avatarImage) {
		return;
	}

	avatarImage.src = src;
	updateAvatarStatus(statusMessage);
}

function applyUrlAvatar() {
	if (!avatarUrlInput) {
		return;
	}

	const url = avatarUrlInput.value.trim();

	if (!url) {
		updateAvatarStatus("Please provide an image URL first.");
		return;
	}

	try {
		const parsed = new URL(url);
		safeSetAvatar(parsed.toString(), "Avatar updated from URL.");
	} catch (_error) {
		updateAvatarStatus("Invalid URL. Use a complete image URL.");
	}
}

function applyUploadAvatar(event) {
	const file = event.target.files && event.target.files[0];

	if (!file) {
		return;
	}

	if (currentObjectUrl) {
		URL.revokeObjectURL(currentObjectUrl);
	}

	currentObjectUrl = URL.createObjectURL(file);
	safeSetAvatar(currentObjectUrl, "Avatar updated from local upload.");
}

updateTime();
setInterval(updateTime, 1000);

if (avatarUrlButton) {
	avatarUrlButton.addEventListener("click", applyUrlAvatar);
}

if (avatarUploadInput) {
	avatarUploadInput.addEventListener("change", applyUploadAvatar);
}
