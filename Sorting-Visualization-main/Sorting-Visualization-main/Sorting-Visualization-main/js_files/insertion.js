async function insertion() {
    console.log('In insertion()');

    resetStats(); // Clear previous stats

    const ele = document.querySelectorAll(".bar");
    let comparisons = 0;
    let swaps = 0;

    ele[0].style.background = 'green';

    for (let i = 1; i < ele.length; i++) {
        let j = i - 1;
        let keyHeight = ele[i].style.height;
        ele[i].style.background = 'blue';

        await waitforme(delay);

        while (j >= 0 && (parseInt(ele[j].style.height) > parseInt(keyHeight))) {
            comparisons++;
            ele[j].style.background = 'blue';
            ele[j + 1].style.height = ele[j].style.height;
            swaps++;
            j--;

            await waitforme(delay);

            for (let k = i; k >= 0; k--) {
                ele[k].style.background = 'green';
            }
        }

        if (j >= 0) comparisons++; // Final failed comparison

        ele[j + 1].style.height = keyHeight;
        ele[i].style.background = 'green';
    }

    showInsertionStats(ele.length, comparisons, swaps);
}

function showInsertionStats(n, comparisons, swaps) {
    const complexityBox = document.getElementById("Complexity");

    // Best Case: already sorted → comparisons = N-1, swaps = 0
    // Worst Case: reverse order → comparisons ≈ N(N-1)/2, swaps ≈ N(N-1)/2
    const worst = (n * (n - 1)) / 2;

    let caseType = '';
    if (swaps === 0) {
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
        Time Complexity ≈ ${caseType === 'Best Case' ? 'O(N)' : 'O(N²)'}
    `;
}


const inSortbtn = document.querySelector(".insertionSort");
inSortbtn.addEventListener('click', async function(){
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await insertion();
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});


