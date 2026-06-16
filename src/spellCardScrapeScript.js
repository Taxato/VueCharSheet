// Select spells from aidedd.org, format as Cards, generate, and run the following code in the console

const cards = Array.from(document.querySelectorAll(".blocDescr").values());
const spells = cards
	.map(card => {
		const name = card.querySelector("h1").textContent;
		const levelSchoolClass = card.querySelector(".ecole").textContent;
		const level = +levelSchoolClass.match(/\d/);
		const castTime = card.querySelector(".t").textContent.split(": ")[1];
		const range = card.querySelector(".r").textContent.split(": ")[1];
		const components = card.querySelector(".c").textContent.split(": ")[1];
		const duration = card.querySelector(".d").textContent.split(": ")[1];
		return {
			name,
			levelSchoolClass,
			level,
			castTime,
			range,
			components,
			duration,
		};
	})
	.sort((a, b) =>
		a.level == b.level ? a.name.localeCompare(b) : a.level - b.level
	);
