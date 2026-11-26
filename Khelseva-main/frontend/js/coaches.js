async function loadMatchingCoach() {
  const profile = document.querySelector('[data-coach-profile]');
  if (!profile) return;

  const name = profile.querySelector('[data-coach-name]');
  const sport = profile.querySelector('[data-coach-sport]');
  const bio = profile.querySelector('[data-coach-bio]');
  const empty = profile.querySelector('[data-coach-empty]');
  const image = profile.querySelector('[data-coach-image]');
  const learningLink = profile.querySelector('[data-coach-learning]');
  const actions = document.querySelector('[data-coach-actions]');

  try {
    const response = await fetch('/api/coaches/mine');
    const data = await response.json();

    if (response.status === 401) {
      window.location.href = '/login.html';
      return;
    }
    if (!response.ok) throw new Error(data.message || 'Unable to load coach');

    if (!data.coach) {
      if (image) image.hidden = true;
      if (name) name.hidden = true;
      if (sport) sport.hidden = true;
      if (bio) bio.hidden = true;
      if (learningLink) learningLink.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = data.sport
          ? `No ${data.sport} coach is available yet.`
          : 'Select a sport in your profile to find a matching coach.';
      }
      return;
    }

    const coach = data.coach;
    if (name) name.textContent = coach.name;
    if (sport) sport.textContent = `${coach.sport} Coach`;
    if (bio) {
      bio.textContent = coach.bio ? `"${coach.bio}"` : '';
      bio.hidden = !coach.bio;
    }
    if (image && coach.imageUrl) image.src = coach.imageUrl;
    if (image) image.alt = `${coach.name}, ${coach.sport} coach`;
    if (learningLink) learningLink.hidden = false;

    if (actions) {
      const videoLink = actions.querySelector('[data-coach-video]');
      const contactLink = actions.querySelector('[data-coach-contact]');
      if (videoLink && coach.videoUrl) {
        videoLink.href = coach.videoUrl;
        videoLink.target = '_blank';
        videoLink.rel = 'noopener noreferrer';
        videoLink.hidden = false;
      }
      if (contactLink && coach.contactUrl) {
        contactLink.href = coach.contactUrl;
        contactLink.target = '_blank';
        contactLink.rel = 'noopener noreferrer';
        contactLink.hidden = false;
      }
      actions.hidden = !coach.videoUrl && !coach.contactUrl;
    }
  } catch (error) {
    if (empty) {
      empty.hidden = false;
      empty.textContent = error.message || 'Unable to load a matching coach.';
    }
  }
}

loadMatchingCoach();
