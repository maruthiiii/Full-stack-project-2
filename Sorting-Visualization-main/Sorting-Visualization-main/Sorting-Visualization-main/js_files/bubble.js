async function bubble() {
    console.log('In bubble()');

    resetStats(); 
    
    const ele = document.querySelectorAll(".bar");
    let comparisonCount = 0;
    let swapCount = 0;

    for (let i = 0; i < ele.length - 1; i++) {
        for (let j = 0; j < ele.length - i - 1; j++) {
            ele[j].style.background = 'blue';
            ele[j + 1].style.background = 'blue';

            comparisonCount++;

            if (parseInt(ele[j].style.height) > parseInt(ele[j + 1].style.height)) {
                await waitforme(delay);
                swap(ele[j], ele[j + 1]);
                swapCount++;
            }

            ele[j].style.background = 'cyan';
            ele[j + 1].style.background = 'cyan';
        }
        ele[ele.length - 1 - i].style.background = 'green';
    }
    ele[0].style.background = 'green';

    showBubbleStats(ele.length, comparisonCount, swapCount);
}



function showBubbleStats(n, comparisons, swaps) {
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
        Time Complexity ≈ ${caseType === 'Best Case' ? 'O(N)' : 'O(N²)'}
    `;
}



const bubSortbtn = document.querySelector(".bubbleSort");
bubSortbtn.addEventListener('click', async function(){
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();
    await bubble();
    enableSortingBtn();
    enableSizeSlider();
    enableNewArrayBtn();
});
