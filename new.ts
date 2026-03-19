function findMax(arr:number[]):number{
    if(arr.length==0){
        return -1;
    }
    let max=-1;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            max=arr[i];
        }
    }
    return max;
}

const nums=[10,20,30,40,50];
console.log(findMax(nums));
