class Solution {
    graphColoring(adj, m) {
        // code here
        
        const v = adj.length;
        
        const colors = new Array(v).fill(0); // 0 means uncolored
        
        // function isValid(){
            
        //     return adj.every((neighbors, v) => 
        //     neighbors.every(u => colors[u] !== colors[v])
        //     );
            
        // }
        
        function solve(v){
            
            if(v === adj.length) return true;
            
            for(let color = 1; color <= m; color++){
                
                const conflict = adj[v].some(u => u === v ||colors[u] === color);
                if(conflict) continue;
                
                colors[v] = color;
                if(solve(v + 1)) return true;
                colors[v] = 0;
            }
            
            return false;
        }
        
        return solve(0);
        
        
        
    }
}