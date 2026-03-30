const STORAGE_KEY = 'brandPromptProfiles_v1';

const elements = {
    form: document.getElementById('prompt-form'),
    brand: document.getElementById('brand'),
    campaign: document.getElementById('campaign'),
    objective: document.getElementById('objective'),
    audience: document.getElementById('audience'),
    market: document.getElementById('market'),
    budget: document.getElementById('budget'),
    tone: document.getElementById('tone'),
    valueProp: document.getElementById('valueProp'),
    constraints: document.getElementById('constraints'),
    cta: document.getElementById('cta'),
    saveProfile: document.getElementById('save-profile'),
    savedProfiles: document.getElementById('saved-profiles'),
    outputEmpty: document.getElementById('output-empty'),
    outputList: document.getElementById('output-list'),
    outputTemplate: document.getElementById('output-template'),
};

let profiles = loadProfiles();

function loadProfiles() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];

    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.error('Could not parse saved profiles', error);
        return [];
    }
}

function persistProfiles() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

function getSelectedChannels() {
    const checkedChannels = Array.from(document.querySelectorAll('.platforms input:checked'));
    return checkedChannels.map((item) => item.value);
}

function collectContext() {
    return {
        brand: elements.brand.value.trim(),
        campaign: elements.campaign.value.trim(),
        objective: elements.objective.value,
        audience: elements.audience.value.trim(),
        market: elements.market.value.trim(),
        budget: elements.budget.value,
        channels: getSelectedChannels(),
        tone: elements.tone.value.trim(),
        valueProp: elements.valueProp.value.trim(),
        constraints: elements.constraints.value.trim() || 'No additional constraints provided.',
        cta: elements.cta.value.trim(),
    };
}

function validateContext(context) {
    if (context.channels.length === 0) {
        alert('Select at least one channel.');
        return false;
    }
    return true;
}

function promptSet(context) {
    const channelList = context.channels.join(', ');

    return [
        {
            title: '1) Strategic Big-Idea Prompt',
            body: `You are a senior advertising strategist helping a Brand Solutions Executive at an agency.\n\nCampaign context:\n- Brand: ${context.brand}\n- Campaign: ${context.campaign}\n- Objective: ${context.objective}\n- Audience: ${context.audience}\n- Market: ${context.market}\n- Budget tier: ${context.budget}\n- Channels: ${channelList}\n- Brand voice: ${context.tone}\n- Value proposition: ${context.valueProp}\n- Constraints: ${context.constraints}\n- CTA: ${context.cta}\n\nTask:\n1) Propose 3 distinct campaign territories (insight + message angle + why now).\n2) For each territory, define best-fit channels and role of each channel in the funnel.\n3) Provide one recommended territory with rationale and expected KPI impact.\n4) Include a 30-second internal pitch script for client presentation.\n\nOutput format:\n- Territory 1\n- Territory 2\n- Territory 3\n- Recommended Direction\n- 30-Second Pitch`,
        },
        {
            title: '2) Multi-Platform Creative Prompt',
            body: `Act as an award-winning creative director and performance copywriter.\n\nUsing this campaign context:\n- Brand: ${context.brand}\n- Campaign: ${context.campaign}\n- Objective: ${context.objective}\n- Audience: ${context.audience}\n- Channels: ${channelList}\n- Tone: ${context.tone}\n- Value proposition: ${context.valueProp}\n- CTA: ${context.cta}\n- Constraints: ${context.constraints}\n\nGenerate:\n1) 10 paid social hooks (under 9 words).\n2) 5 short-form video concepts (15-30 sec) with opening shot + VO + end frame CTA.\n3) 6 ad copy variants for A/B testing (problem/solution, testimonial, urgency, educational, contrarian, aspirational).\n4) 3 visual style routes with color and mood direction aligned to brand voice.\n\nKeep outputs execution-ready for agency production and platform policy-safe.`,
        },
        {
            title: '3) Client-Facing Proposal Prompt',
            body: `You are a solutions consultant preparing a polished client recommendation deck.\n\nCampaign details:\n- Client: ${context.brand}\n- Campaign: ${context.campaign}\n- Objective: ${context.objective}\n- Audience: ${context.audience}\n- Market: ${context.market}\n- Budget tier: ${context.budget}\n- Channels: ${channelList}\n\nCreate a concise proposal outline with:\n1) Business challenge framing.\n2) Strategic response and channel mix logic.\n3) Media-flight recommendation for 12 weeks.\n4) KPI tree (primary, secondary, diagnostic metrics).\n5) Testing roadmap (first 4 weeks).\n6) Risk mitigation notes.\n7) Executive summary in 5 bullets for stakeholders.\n\nUse crisp, boardroom-friendly language suitable for a Brand Solutions Executive.`,
        },
        {
            title: '4) Optimization Sprint Prompt',
            body: `Act as a growth analyst running weekly optimization for this campaign:\n- Brand: ${context.brand}\n- Campaign: ${context.campaign}\n- Objective: ${context.objective}\n- Channels: ${channelList}\n- Audience: ${context.audience}\n- Budget tier: ${context.budget}\n\nGenerate a week-by-week optimization playbook that includes:\n1) What to check daily, twice weekly, and weekly.\n2) Rules for pausing/iterating creatives based on CTR, CVR, CPC, CPA trends.\n3) Budget reallocation triggers across channels.\n4) New audience tests to launch in week 2 and week 4.\n5) Reporting template to send clients every Friday.\n\nReturn practical actions in table format with owner, deadline, and expected outcome.`,
        },
    ];
}

function renderOutput(prompts) {
    elements.outputList.innerHTML = '';
    const fragment = document.createDocumentFragment();

    prompts.forEach((item) => {
        const node = elements.outputTemplate.content.cloneNode(true);
        const title = node.querySelector('.output-title');
        const body = node.querySelector('.output-body');
        const copyBtn = node.querySelector('.copy-btn');

        title.textContent = item.title;
        body.textContent = item.body;

        copyBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(item.body);
                copyBtn.textContent = 'Copied!';
                setTimeout(() => {
                    copyBtn.textContent = 'Copy';
                }, 1200);
            } catch (error) {
                console.error('Clipboard copy failed', error);
                alert('Clipboard permission blocked. Copy manually from the card.');
            }
        });

        fragment.appendChild(node);
    });

    elements.outputEmpty.classList.add('hidden');
    elements.outputList.classList.remove('hidden');
    elements.outputList.appendChild(fragment);
}

function populateProfileDropdown() {
    elements.savedProfiles.innerHTML = '<option value="">Load saved profile</option>';

    profiles.forEach((profile) => {
        const option = document.createElement('option');
        option.value = profile.id;
        option.textContent = `${profile.campaign} — ${profile.brand}`;
        elements.savedProfiles.appendChild(option);
    });
}

function applyProfile(profile) {
    elements.brand.value = profile.brand;
    elements.campaign.value = profile.campaign;
    elements.objective.value = profile.objective;
    elements.audience.value = profile.audience;
    elements.market.value = profile.market;
    elements.budget.value = profile.budget;
    elements.tone.value = profile.tone;
    elements.valueProp.value = profile.valueProp;
    elements.constraints.value = profile.constraints;
    elements.cta.value = profile.cta;

    const channelSet = new Set(profile.channels);
    document.querySelectorAll('.platforms input').forEach((checkbox) => {
        checkbox.checked = channelSet.has(checkbox.value);
    });
}

function onGenerate(event) {
    event.preventDefault();
    const context = collectContext();
    if (!validateContext(context)) return;

    const prompts = promptSet(context);
    renderOutput(prompts);
}

function onSaveProfile() {
    const context = collectContext();
    if (!validateContext(context)) return;

    const id = `${context.brand}-${context.campaign}`.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const existingIndex = profiles.findIndex((item) => item.id === id);
    const profile = { id, ...context };

    if (existingIndex >= 0) {
        profiles[existingIndex] = profile;
    } else {
        profiles.unshift(profile);
    }

    persistProfiles();
    populateProfileDropdown();
    elements.savedProfiles.value = id;
}

function init() {
    elements.form.addEventListener('submit', onGenerate);
    elements.saveProfile.addEventListener('click', onSaveProfile);
    elements.savedProfiles.addEventListener('change', (event) => {
        const profile = profiles.find((item) => item.id === event.target.value);
        if (!profile) return;
        applyProfile(profile);
    });

    populateProfileDropdown();
}

init();
