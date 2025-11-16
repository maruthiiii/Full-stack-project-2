let heapComparisons = 0;
let heapSwaps = 0;

 resetStats();

async function heapify(ele, n, i) {
    let largest = i;
    let left = 2 * i + 1;
    let right = 2 * i + 2;

    // Highlight current node
    ele[i].style.background = 'red';
    if (left < n) ele[left].style.background = 'yellow';
    if (right < n) ele[right].style.background = 'yellow';
    await waitforme(delay);

    if (left < n && parseInt(ele[left].style.height) > parseInt(ele[largest].style.height)) {
        largest = left;
    }
    heapComparisons++;

    if (right < n && parseInt(ele[right].style.height) > parseInt(ele[largest].style.height)) {
        largest = right;
    }
    heapComparisons++;

    if (largest !== i) {
        swap(ele[i], ele[largest]);
        heapSwaps++;
        await waitforme(delay);

        ele[largest].style.background = 'red';
        ele[i].style.background = 'yellow';

        await heapify(ele, n, largest);
    }

    ele[i].style.background = 'cyan';
    if (left < n) ele[left].style.background = 'cyan';
    if (right < n) ele[right].style.background = 'cyan';
}

async function heapSort(ele) {
    resetStats();
    let n = ele.length;

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        await heapify(ele, n, i);
    }

    // One by one extract elements
    for (let i = n - 1; i > 0; i--) {
        swap(ele[0], ele[i]);
        heapSwaps++;
        ele[i].style.background = 'green';
        await waitforme(delay);
        await heapify(ele, i, 0);
    }
    ele[0].style.background = 'green';

    showHeapStats(n, heapComparisons, heapSwaps);
}

function showHeapStats(n, comparisons, swaps) {
    const complexityBox = document.getElementById("Complexity");
    const worst = n * (n - 1) / 2;
    const logN = Math.log2(n);

    let caseType = '';
    if (comparisons <= n * logN) {
        caseType = 'Best Case';
    } else if (comparisons >= worst * 0.9) {
        caseType = 'Worst Case';
    } else {
        caseType = 'Average Case';
    }

    complexityBox.innerHTML = `
        <strong>${caseType}</strong><br>
        Array Size (N): ${n} <br>
        Comparisons: ${comparisons} <br>
        Swaps: ${swaps} <br>
        Time Complexity ≈ ${caseType === 'Worst Case' ? 'O(N²)' : 'O(N log N)'}
    `;
}

// Add button click event
const heapSortBtn = document.querySelector(".heapSort");
heapSortBtn.addEventListener('click', async function () {
    let ele = document.querySelectorAll('.bar');
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await heapSort(ele);
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
