// Hero film controls and scroll reveals

    const video = document.getElementById('heroVideo');
    const replayBtn = document.getElementById('replayBtn');
    const progressFill = document.getElementById('progressFill');
    const percentLabel = document.getElementById('percentLabel');
    const stageLabel = document.getElementById('stageLabel');
    const imageCard = document.getElementById('imageCard');

    const stages = [
      { at: 0.00, label: '01 / The Origins' },
      { at: 0.18, label: '02 / The Vision' },
      { at: 0.38, label: '03 / The Rise' },
      { at: 0.61, label: '04 / The Craft' },
      { at: 0.84, label: '05 / The Reveal' }
    ];

    function updateVideoUI(){
      if(!video.duration) return;
      const p = Math.min(1, Math.max(0, video.currentTime / video.duration));
      progressFill.style.width = (p * 100) + '%';
      percentLabel.textContent = Math.round(p * 100) + '%';

      let current = stages[0].label;
      for(const s of stages){ if(p >= s.at) current = s.label; }
      stageLabel.textContent = current;
    }

    video.addEventListener('timeupdate', updateVideoUI);
    video.addEventListener('loadedmetadata', updateVideoUI);
    video.addEventListener('ended', ()=>{ document.getElementById('filmState').textContent='Film Complete';
      progressFill.style.width = '100%';
      percentLabel.textContent = '100%';
      stageLabel.textContent = '05 / The Reveal';
    });

    replayBtn.addEventListener('click', ()=>{
      video.currentTime = 0;
      document.getElementById('filmState').textContent='Film Playing';
      video.play().catch(()=>{document.getElementById('filmState').textContent='Press Replay to Play';});
    });

    video.muted = true; video.play().catch(()=>{document.getElementById('filmState').textContent='Press Replay to Play';});
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ imageCard.classList.add('visible'); }
      });
    }, {threshold: .18});
    obs.observe(imageCard);
    const collection = document.getElementById('residences');
    const collectionObserver = new IntersectionObserver(entries => { if(entries.some(e=>e.isIntersecting)){collection.classList.add('in-view');collectionObserver.disconnect();} },{threshold:.15});
    collectionObserver.observe(collection);
  
