```c
#include <stdio.h>

int main() {
    int pages[20], frames[10];
    int n, f, i, j, faults = 0;

    printf("Enter number of pages: ");
    scanf("%d", &n);

    printf("Enter page reference string: ");
    for(i = 0; i < n; i++)
        scanf("%d", &pages[i]);

    printf("Enter number of frames: ");
    scanf("%d", &f);

    // FIFO Algorithm
    for(i = 0; i < f; i++)
        frames[i] = -1;

    int pos = 0;

    for(i = 0; i < n; i++) {
        int found = 0;

        for(j = 0; j < f; j++) {
            if(frames[j] == pages[i])
                found = 1;
        }

        if(!found) {
            frames[pos] = pages[i];
            pos = (pos + 1) % f;
            faults++;
        }
    }

    printf("\nFIFO Page Faults = %d\n", faults);

    // LRU Algorithm
    faults = 0;
    int time[10] = {0};

    for(i = 0; i < f; i++)
        frames[i] = -1;

    for(i = 0; i < n; i++) {
        int found = 0;

        for(j = 0; j < f; j++) {
            if(frames[j] == pages[i]) {
                found = 1;
                time[j] = i + 1;
            }
        }

        if(!found) {
            int pos = 0;

            for(j = 1; j < f; j++) {
                if(time[j] < time[pos])
                    pos = j;
            }

            frames[pos] = pages[i];
            time[pos] = i + 1;
            faults++;
        }
    }

    printf("LRU Page Faults = %d\n", faults);

    return 0;
}
```