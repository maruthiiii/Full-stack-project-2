async function selection() {
    console.log('In selection()');

    resetStats();  

    const ele = document.querySelectorAll(".bar");
    let comparisonCount = 0;
    let swapCount = 0;

    for (let i = 0; i < ele.length; i++) {
        let min_index = i;
        ele[i].style.background = 'blue';

        for (let j = i + 1; j < ele.length; j++) {
            ele[j].style.background = 'red';

            comparisonCount++;
            await waitforme(delay);

            if (parseInt(ele[j].style.height) < parseInt(ele[min_index].style.height)) {
                if (min_index !== i) {
                    ele[min_index].style.background = 'cyan';
                }
                min_index = j;
            } else {
                ele[j].style.background = 'cyan';
            }
        }

        await waitforme(delay);
        if (min_index !== i) {
            swap(ele[min_index], ele[i]);
            swapCount++;
        }

        ele[min_index].style.background = 'cyan';
        ele[i].style.background = 'green';
    }

    showSelectionStats(ele.length, comparisonCount, swapCount);
}

function showSelectionStats(n, comparisons, swaps) {
    const complexityBox = document.getElementById("Complexity");

    // Worst case comparisons = n(n-1)/2
    const worst = (n * (n - 1)) / 2;

    // Determine case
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
        Time Complexity ≈ ${caseType === 'Best Case' ? 'O(N²)' : 'O(N²)'}
    `;
}

const selectionSortbtn = document.querySelector(".selectionSort");
selectionSortbtn.addEventListener('click', async function () {
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await selection();
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
