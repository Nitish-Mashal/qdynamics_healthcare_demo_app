(() => {
	const mainSection = document.querySelector(".main-section");
	if (!mainSection || mainSection.querySelector(".qdh-demo-notice")) {
		return;
	}

	const notice = document.createElement("div");
	notice.className = "qdh-demo-notice";

	const message = document.createElement("span");
	message.textContent = "Shared playground, not your hospital. Data is wiped every night. ";

	const link = document.createElement("a");
	link.href = "https://quantumberg.com/Contact";
	link.target = "_blank";
	link.rel = "noopener noreferrer";
	link.textContent = "Get your own Healthcare →";

	notice.append(message, link);
	mainSection.insertBefore(notice, mainSection.firstChild);
})();
