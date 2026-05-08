// Eastern Nigeria location data
const LOCATIONS = {
  "Abia": {
    "Aba": ["Aba North", "Aba South"],
    "Umuahia": ["Umuahia North", "Umuahia South"],
    "Arochukwu": ["Arochukwu"],
    "Isuikwuato": ["Isuikwuato"],
    "Obi Ngwa": ["Obi Ngwa"],
    "Ikwuano": ["Ikwuano"],
    "Isiala Ngwa North": ["Isiala Ngwa North"],
    "Isiala Ngwa South": ["Isiala Ngwa South"],
    "Osisioma": ["Osisioma Ngwa"],
    "Ugwunagbo": ["Ugwunagbo"],
    "Ukwa East": ["Ukwa East"],
    "Ukwa West": ["Ukwa West"],
    "Obingwa": ["Obingwa"]
  },
  "Anambra": {
    "Onitsha": ["Onitsha North", "Onitsha South"],
    "Awka": ["Awka North", "Awka South"],
    "Nnewi": ["Nnewi North", "Nnewi South"],
    "Aguleri": ["Anambra East"],
    "Enugwu-Ukwu": ["Njikoka"],
    "Ozubulu": ["Ekwusigo"],
    "Ogidi": ["Idemili North"],
    "Nkpor": ["Idemili South"],
    "Agulu": ["Anaocha"],
    "Orumba": ["Orumba North", "Orumba South"],
    "Dunukofia": ["Dunukofia"],
    "Ihiala": ["Ihiala"],
    "Ogbaru": ["Ogbaru"],
    "Oyi": ["Oyi"]
  },
  "Ebonyi": {
    "Abakaliki": ["Abakaliki"],
    "Onueke": ["Ezza North", "Ezza South"],
    "Afikpo": ["Afikpo North", "Afikpo South"],
    "Ikem": ["Isi Uzo"],
    "Edda": ["Ohaozara"],
    "Ishielu": ["Ishielu"],
    "Ivo": ["Ivo"],
    "Ikwo": ["Ikwo"],
    "Ohafia": ["Ohaukwu"]
  },
  "Enugu": {
    "Enugu": ["Enugu East", "Enugu North", "Enugu South"],
    "Nsukka": ["Nsukka"],
    "Awgu": ["Awgu"],
    "Agbani": ["Nkanu West"],
    "Udi": ["Udi"],
    "Igbo-Eze North": ["Igbo-Eze North"],
    "Igbo-Eze South": ["Igbo-Eze South"],
    "Isi Uzo": ["Isi Uzo"],
    "Aninri": ["Aninri"],
    "Ezeagu": ["Ezeagu"],
    "Igbo-Etiti": ["Igbo-Etiti"],
    "Nkanu East": ["Nkanu East"],
    "Uzouwani": ["Uzo-Uwani"]
  },
  "Imo": {
    "Owerri": ["Owerri Municipal", "Owerri North", "Owerri West"],
    "Orlu": ["Orlu"],
    "Okigwe": ["Okigwe"],
    "Mbaise": ["Aboh Mbaise", "Ahiazu Mbaise"],
    "Oguta": ["Oguta"],
    "Ngor-Okpala": ["Ngor-Okpala"],
    "Njaba": ["Njaba"],
    "Ikeduru": ["Ikeduru"],
    "Isiala Mbano": ["Isiala Mbano"],
    "Ihitte/Uboma": ["Ihitte/Uboma"],
    "Ideato North": ["Ideato North"],
    "Ideato South": ["Ideato South"],
    "Oru East": ["Oru East"],
    "Oru West": ["Oru West"],
    "Ohaji/Egbema": ["Ohaji/Egbema"],
    "Onuimo": ["Onuimo"]
  }
};

function populateStateDropdown(selectEl) {
  selectEl.innerHTML = '<option value="">Select State</option>';
  Object.keys(LOCATIONS).forEach(state => {
    const opt = document.createElement('option');
    opt.value = state;
    opt.textContent = state;
    selectEl.appendChild(opt);
  });
}

function populateTownDropdown(townEl, state, lgaEl) {
  townEl.innerHTML = '<option value="">Select Town</option>';
  townEl.disabled = !state;
  if (lgaEl) { lgaEl.innerHTML = '<option value="">Select LGA</option>'; lgaEl.disabled = true; }
  if (!state || !LOCATIONS[state]) return;
  Object.keys(LOCATIONS[state]).forEach(town => {
    const opt = document.createElement('option');
    opt.value = town;
    opt.textContent = town;
    townEl.appendChild(opt);
  });
  townEl.disabled = false;
}

function populateLGADropdown(lgaEl, state, town) {
  lgaEl.innerHTML = '<option value="">Select LGA</option>';
  lgaEl.disabled = true;
  if (!state || !town || !LOCATIONS[state] || !LOCATIONS[state][town]) return;
  LOCATIONS[state][town].forEach(lga => {
    const opt = document.createElement('option');
    opt.value = lga;
    opt.textContent = lga;
    lgaEl.appendChild(opt);
  });
  lgaEl.disabled = false;
}

function initLocationCascade(stateId, townId, lgaId) {
  const stateEl = document.getElementById(stateId);
  const townEl = document.getElementById(townId);
  const lgaEl = lgaId ? document.getElementById(lgaId) : null;
  if (!stateEl || !townEl) return;
  populateStateDropdown(stateEl);
  townEl.disabled = true;
  if (lgaEl) lgaEl.disabled = true;
  stateEl.addEventListener('change', () => {
    populateTownDropdown(townEl, stateEl.value, lgaEl);
  });
  townEl.addEventListener('change', () => {
    if (lgaEl) populateLGADropdown(lgaEl, stateEl.value, townEl.value);
  });
}
