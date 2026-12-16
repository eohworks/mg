/* Bag — cart state and rendering for the .bag drawer (css/bag.css).
   Items are kept in localStorage so the bag survives page changes.
   Add to bag: any element with [data-bag-add] and data-product-* attributes.
   The drawer (#siteBagPanel) opens after an item is added. */
(function () {
  // v2: products now priced at $80. The new key drops bags saved with the old $0 prices.
  var STORAGE_KEY = "mera-gaar-bag-v2";
  var panel = document.getElementById("siteBagPanel");
  if (!panel) return;

  var list = document.getElementById("siteBagList");
  var summary = document.getElementById("siteBagSummary");
  var total = document.getElementById("siteBagTotal");
  var emptyMessage = panel.querySelector(".bag__empty");
  var shopButton = panel.querySelector(".bag__shop");
  var checkoutButton = panel.querySelector(".bag__checkout");
  var applePayButton = panel.querySelector(".bag__apple-pay");
  var delivery = panel.querySelector(".bag__delivery");

  function load() {
    try {
      var items = JSON.parse(localStorage.getItem(STORAGE_KEY));
      return Array.isArray(items) ? items : [];
    } catch (error) {
      return [];
    }
  }

  function save(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      /* Storage unavailable (private mode): the bag still works for this page. */
    }
  }

  function formatPrice(value) {
    return "$" + value.toFixed(2);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function buildItem(item, index) {
    var li = el("li", "bag__item");

    var image = el("div", "bag__image");
    var img = el("img");
    img.src = item.image;
    img.alt = item.name + " " + item.variant;
    image.appendChild(img);

    var details = el("div", "bag__details");
    var info = el("div", "bag__info");

    var headingRow = el("div", "bag__heading-row");
    var name = el("p", "bag__name");
    name.appendChild(document.createTextNode(item.name));
    name.appendChild(document.createElement("br"));
    name.appendChild(document.createTextNode(item.variant));
    headingRow.appendChild(name);
    headingRow.appendChild(el("p", "bag__price", formatPrice(item.price)));

    info.appendChild(headingRow);
    info.appendChild(el("p", "bag__meta", item.weight));

    var qtyRow = el("div", "bag__qty-row");
    var qty = el("div", "bag__qty");
    qty.appendChild(el("span", "bag__qty-label", "QTY"));

    var minus = el("button", "bag__qty-button", "–");
    minus.type = "button";
    minus.setAttribute("aria-label", "Decrease quantity");
    minus.setAttribute("data-bag-action", "decrease");
    minus.setAttribute("data-index", String(index));

    qty.appendChild(minus);
    qty.appendChild(el("span", "bag__qty-value", String(item.qty)));

    var plus = el("button", "bag__qty-button", "+");
    plus.type = "button";
    plus.setAttribute("aria-label", "Increase quantity");
    plus.setAttribute("data-bag-action", "increase");
    plus.setAttribute("data-index", String(index));
    qty.appendChild(plus);

    var remove = el("button", "bag__remove", "Remove");
    remove.type = "button";
    remove.setAttribute("data-bag-action", "remove");
    remove.setAttribute("data-index", String(index));

    qtyRow.appendChild(qty);
    qtyRow.appendChild(remove);

    details.appendChild(info);
    details.appendChild(qtyRow);

    li.appendChild(image);
    li.appendChild(details);
    return li;
  }

  // Shows the total quantity next to every navbar bag icon; hidden when empty.
  function updateBagCounts(items) {
    var count = items.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);

    document.querySelectorAll(".site__wide-bag").forEach(function (button) {
      var badge = button.querySelector(".site__wide-bag-count");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "site__wide-bag-count";
        button.appendChild(badge);
      }
      badge.textContent = String(count);
      badge.hidden = count === 0;
    });
  }

  function render(items) {
    var hasItems = items.length > 0;

    list.textContent = "";
    items.forEach(function (item, index) {
      list.appendChild(buildItem(item, index));
    });

    var subtotal = items.reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
    total.textContent = formatPrice(subtotal);

    updateBagCounts(items);

    list.hidden = !hasItems;
    delivery.hidden = !hasItems;
    summary.hidden = !hasItems;
    checkoutButton.hidden = !hasItems;
    applePayButton.hidden = !hasItems;
    emptyMessage.hidden = hasItems;
    shopButton.hidden = hasItems;
  }

  var items = load();
  render(items);

  list.addEventListener("click", function (event) {
    var button = event.target.closest("[data-bag-action]");
    if (!button) return;

    var index = Number(button.getAttribute("data-index"));
    var action = button.getAttribute("data-bag-action");
    var current = load();
    if (!current[index]) return;

    if (action === "remove") {
      current.splice(index, 1);
    } else if (action === "increase") {
      current[index].qty += 1;
    } else if (action === "decrease") {
      current[index].qty = Math.max(1, current[index].qty - 1);
    }

    save(current);
    render(current);
  });

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-bag-add]");
    if (!button) return;

    var current = load();
    var id = button.getAttribute("data-product-id");
    var existing = current.find(function (item) {
      return item.id === id;
    });

    if (existing) {
      existing.qty += 1;
    } else {
      current.push({
        id: id,
        name: button.getAttribute("data-product-name"),
        variant: button.getAttribute("data-product-variant"),
        weight: button.getAttribute("data-product-weight"),
        price: Number(button.getAttribute("data-product-price")),
        image: button.getAttribute("data-product-image"),
        qty: 1
      });
    }

    save(current);
    render(current);
    panel.hidden = false;
  });
})();
