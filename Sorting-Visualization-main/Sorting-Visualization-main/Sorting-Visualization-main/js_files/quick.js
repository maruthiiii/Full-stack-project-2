let quickComparisons = 0;
let quickSwaps = 0;

resetStats();
async function partitionLomuto(ele, l, r) {
    let i = l - 1;
    ele[r].style.background = 'red';

    for (let j = l; j <= r - 1; j++) {
        ele[j].style.background = 'yellow';
        await waitforme(delay);

        quickComparisons++; // Count comparison

        if (parseInt(ele[j].style.height) < parseInt(ele[r].style.height)) {
            i++;
            swap(ele[i], ele[j]);
            quickSwaps++; // Count swap

            ele[i].style.background = 'orange';
            if (i !== j) ele[j].style.background = 'orange';

            await waitforme(delay);
        } else {
            ele[j].style.background = 'pink';
        }
    }

    i++;
    await waitforme(delay);
    swap(ele[i], ele[r]);
    quickSwaps++; // Count final swap
    ele[r].style.background = 'pink';
    ele[i].style.background = 'green';

    await waitforme(delay);

    for (let k = 0; k < ele.length; k++) {
        if (ele[k].style.background !== 'green') {
            ele[k].style.background = 'cyan';
        }
    }

    return i;
}

async function quickSort(ele, l, r) {
    if (l < r) {
        let pivot_index = await partitionLomuto(ele, l, r);
        await quickSort(ele, l, pivot_index - 1);
        await quickSort(ele, pivot_index + 1, r);
    } else {
        if (l >= 0 && r >= 0 && l < ele.length && r < ele.length) {
            ele[l].style.background = 'green';
            ele[r].style.background = 'green';
        }
    }
}

function showQuickStats(n, comparisons, swaps) {
    const complexityBox = document.getElementById("Complexity");

    const worst = (n * (n - 1)) / 2;
    let caseType = '';

    if (swaps === 0 || comparisons < n * Math.log2(n)) {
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
        Time Complexity ≈ ${
            caseType === 'Best Case' ? 'O(N log N)' :
            caseType === 'Worst Case' ? 'O(N²)' :
            'O(N log N)'
        }
    `;
}

const quickSortbtn = document.querySelector(".quickSort");
quickSortbtn.addEventListener('click', async function () {
    const ele = document.querySelectorAll('.bar');
    const n = ele.length;

    resetStats();
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();

    await quickSort(ele, 0, n - 1);

    showQuickStats(n, quickComparisons, quickSwaps);

    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
