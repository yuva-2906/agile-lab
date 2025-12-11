#include <iostream>
#include <time.h>

using namespace std;


void bubbleSort(int arr[], int n){
    for(int i = 0 ; i < n ; i++){
        for(int j = 0 ; j < n - i - 1 ; j++){
            if(arr[j] > arr[j+1]){
                int temp= arr[j];
                arr[j] = arr[j+1];
                arr[j+1] = temp;
            }
        }
    }
}

int LS(int ar[], int n , int key){

    for(int i = 0 ; i < n ; i++){
        if(ar[i] == key) return i;
    }
    return -1;
}

int BS(int ar[], int n , int key){
    int low = 0 ; int high = n - 1;
    while(low <= high){
        int mid = (low + high)/2;

        if(ar[mid] < key) low = mid + 1;
        else if (ar[mid] < key) low = mid + 1;
        else high = mid -1;
    }
    return -1;
}

int main(){
    int n;
    cout << "Enter the number of numbers: ";
    cin >> n;
    int *ar = new int[n];
    srand(time(0));
    for(int i = 0 ; i < n ; i++){
        ar[i] = rand() % 10000;
    }
    int key;
    cout << "Enter the number to search: ";
    cin >> key;

    double startL = clock();
    int linINd = LS(ar , n , key);
    double endL = clock();

    double timeL = endL - startL;
    cout << " Total time(LS): " << timeL << endl;

    bubbleSort(ar , n);

    double startB = clock();
    int BinINd = BS(ar , n , key);
    double endB = clock();

    double timeB = endB - startB;
    cout << " Total time(BS): " << timeB << endl;    
    return 0;

}