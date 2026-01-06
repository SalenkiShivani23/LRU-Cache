let capacity = 0;
let cache = new Map();
let hits = 0;
let misses = 0;

function setCapacity() {
  capacity = parseInt(document.getElementById("capacity").value);

  if (capacity <= 0) {
    alert("Capacity must be greater than 0");
    return;
  }

  cache.clear(); // reset cache
  hits = 0;
  misses = 0;

  
  document.getElementById("capacityDisplay").innerText = capacity;

  updateStats();
  displayCache();

  alert("Cache capacity set to " + capacity);
}

function put() {
  if (capacity === 0) {
    alert("Set cache capacity first");
    return;
  }

  let key = document.getElementById("key").value.trim();
  let value = document.getElementById("value").value.trim();

  if (!key || !value) {
    alert("Key and Value required");
    return;
  }

  // If key already exists → remove it
  if (cache.has(key)) {
    cache.delete(key);
  }

  // If cache full → remove LRU
  if (cache.size >= capacity) {
    let lruKey = cache.keys().next().value;
    cache.delete(lruKey);
  }

  // Insert as MRU
  cache.set(key, value);

  displayCache(key);
}

function get() {
  let key = document.getElementById("key").value.trim();

  if (!key) {
    alert("Enter key");
    return;
  }

  if (cache.has(key)) {
    hits++;
    let value = cache.get(key);

    
    cache.delete(key);
    cache.set(key, value);

    updateStats();
    displayCache(key);
    alert("Cache HIT → Value = " + value);
  } else {
    misses++;
    updateStats();
    alert("Cache MISS");
  }
}

function updateStats() {
  document.getElementById("hits").innerText = hits;
  document.getElementById("misses").innerText = misses;
}

function displayCache(activeKey = "") {
  let cacheDiv = document.getElementById("cache");
  cacheDiv.innerHTML = "";

  // Display MRU → LRU
  Array.from(cache.entries())
    .reverse()
    .forEach(([key, value]) => {
      let div = document.createElement("div");
      div.className = "cache-item";
      div.innerText = `${key} : ${value}`;

      if (key === activeKey) {
        div.classList.add("active");
      }

      cacheDiv.appendChild(div);
    });
}
