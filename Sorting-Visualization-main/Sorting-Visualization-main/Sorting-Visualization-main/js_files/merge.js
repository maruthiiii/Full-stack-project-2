let mergeComparisons = 0;
let mergeSwaps = 0;

resetStats();

async function merge(ele, low, mid, high) {
    const n1 = mid - low + 1;
    const n2 = high - mid;

    let left = new Array(n1);
    let right = new Array(n2);

    for (let i = 0; i < n1; i++) {
        await waitforme(delay);
        ele[low + i].style.background = 'orange';
        left[i] = ele[low + i].style.height;
    }
    for (let i = 0; i < n2; i++) {
        await waitforme(delay);
        ele[mid + 1 + i].style.background = 'yellow';
        right[i] = ele[mid + 1 + i].style.height;
    }

    await waitforme(delay);

    let i = 0, j = 0, k = low;
    while (i < n1 && j < n2) {
        await waitforme(delay);
        mergeComparisons++;

        if (parseInt(left[i]) <= parseInt(right[j])) {
            ele[k].style.height = left[i];
            ele[k].style.background = (n1 + n2 === ele.length) ? 'green' : 'lightgreen';
            i++;
        } else {
            ele[k].style.height = right[j];
            ele[k].style.background = (n1 + n2 === ele.length) ? 'green' : 'lightgreen';
            j++;
        }
        mergeSwaps++;
        k++;
    }

    while (i < n1) {
        await waitforme(delay);
        ele[k].style.height = left[i];
        ele[k].style.background = (n1 + n2 === ele.length) ? 'green' : 'lightgreen';
        i++;
        k++;
        mergeSwaps++;
    }

    while (j < n2) {
        await waitforme(delay);
        ele[k].style.height = right[j];
        ele[k].style.background = (n1 + n2 === ele.length) ? 'green' : 'lightgreen';
        j++;
        k++;
        mergeSwaps++;
    }
}

async function mergeSort(ele, l, r) {
    if (l >= r) return;
    const m = l + Math.floor((r - l) / 2);
    await mergeSort(ele, l, m);
    await mergeSort(ele, m + 1, r);
    await merge(ele, l, m, r);
}

function showMergeStats(n, comparisons, swaps) {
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

// Button click
const mergeSortbtn = document.querySelector(".mergeSort");
mergeSortbtn.addEventListener('click', async function () {
    let ele = document.querySelectorAll('.bar');
    let l = 0;
    let r = ele.length - 1;

    resetStats();
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await mergeSort(ele, l, r);
    showMergeStats(ele.length, mergeComparisons, mergeSwaps);
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
