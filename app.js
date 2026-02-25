const sages = {
  rav: {
    displayName: "רב (Rav)",
    era: "דור ראשון לאמוראי בבל (המאה ה־3)",
    details:
      "רב (אבא אריכא) נחשב ממייסדי מסורת האמוראים בבבל ומקים ישיבת סורא.",
    aliases: ["רב", "Rav"],
  },
  shmuel: {
    displayName: "שמואל (Shmuel)",
    era: "דור ראשון לאמוראי בבל (המאה ה־3)",
    details:
      "שמואל מנהרדעא היה מן החכמים המרכזיים בבבל, ובסוגיות רבות דבריו מובאים לצד רב.",
    aliases: ["שמואל", "Shmuel"],
  },
  rabbiYochanan: {
    displayName: "רבי יוחנן (Rabbi Yochanan)",
    era: "דור שני לאמוראי ארץ ישראל (המאה ה־3)",
    details:
      "רבי יוחנן עמד בראש בית המדרש בטבריה ונחשב לאחת הדמויות המרכזיות בעיצוב מסורת האמוראים בארץ ישראל.",
    aliases: ["רבי יוחנן", "Rabbi Yochanan"],
  },
  reshLakish: {
    displayName: "ריש לקיש (Resh Lakish)",
    era: "דור שני לאמוראי ארץ ישראל (המאה ה־3)",
    details:
      "ריש לקיש (רבי שמעון בן לקיש) היה בר־פלוגתא מובהק של רבי יוחנן וידוע בחריפותו העיונית.",
    aliases: ["ריש לקיש", "Resh Lakish"],
  },
};

const gemaraPassageHebrew =
  "רב ושמואל נחלקו בדין ממון המוטל בספק, וכל אחד מהם ביאר את יסוד ההכרעה בדרכו. " +
  "לאחר מכן רבי יוחנן הקשה מן המשנה, וריש לקיש תירץ והעמיד את המחלוקת באופנים שונים.";

const container = document.getElementById("gemara-text");
const tooltip = document.getElementById("sage-tooltip");
const tooltipName = document.getElementById("tooltip-name");
const tooltipEra = document.getElementById("tooltip-era");
const tooltipDetails = document.getElementById("tooltip-details");

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function getAliasToSageMap() {
  return Object.values(sages).reduce((acc, sage) => {
    sage.aliases.forEach((alias) => {
      acc[alias] = sage;
    });
    return acc;
  }, {});
}

function renderPassageWithSages(text) {
  const aliasToSage = getAliasToSageMap();
  const aliases = Object.keys(aliasToSage).sort((a, b) => b.length - a.length);

  const pattern = new RegExp(
    `(?<![\\p{L}\\p{M}])(${aliases.map(escapeRegex).join("|")})(?![\\p{L}\\p{M}])`,
    "gu"
  );

  container.innerHTML = text.replace(pattern, (match) => {
    return `<span class="sage-name" data-sage-alias="${match}">${match}</span>`;
  });
}

function moveTooltip(event) {
  const offset = 14;
  const x = Math.min(event.clientX + offset, window.innerWidth - tooltip.offsetWidth - 12);
  const y = Math.min(event.clientY + offset, window.innerHeight - tooltip.offsetHeight - 12);
  tooltip.style.left = `${x}px`;
  tooltip.style.top = `${y}px`;
}

container.addEventListener("mouseover", (event) => {
  const sageElement = event.target.closest(".sage-name");
  if (!sageElement) {
    return;
  }

  const aliasToSage = getAliasToSageMap();
  const alias = sageElement.dataset.sageAlias;
  const sage = aliasToSage[alias];

  if (!sage) {
    return;
  }

  tooltipName.textContent = sage.displayName;
  tooltipEra.textContent = sage.era;
  tooltipDetails.textContent = sage.details;
  tooltip.classList.remove("hidden");
  moveTooltip(event);
});

container.addEventListener("mousemove", (event) => {
  if (!tooltip.classList.contains("hidden")) {
    moveTooltip(event);
  }
});

container.addEventListener("mouseout", (event) => {
  const leavingSage = event.target.closest(".sage-name");
  if (!leavingSage) {
    return;
  }

  const entering = event.relatedTarget && event.relatedTarget.closest(".sage-name");
  if (!entering) {
    tooltip.classList.add("hidden");
  }
});

renderPassageWithSages(gemaraPassageHebrew);
