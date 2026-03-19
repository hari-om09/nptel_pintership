/*

class Node {
public:
    int data;
    Node* left;
    Node* right;

    Node(int val) {
        data = val;
        left = nullptr;
        right = nullptr;
    }
};

*/

class Solution {
  public:
    bool isLeaf(Node * root){
        return root != nullptr && root->left == nullptr && root->right == nullptr;
    }
    long long rec(Node * root){
        if (root == nullptr) return 0;
        if (isLeaf(root)) return root->data;

        long long left = rec(root->left);
        long long right = rec(root->right);
        
        if(left == -1 || right == -1) return -1;
        if(left + right != root->data) return -1;
        return left + right;
    }
    bool isSumProperty(Node *root) {
        // code here
        if (root == nullptr) return true;
        return rec(root) != -1;
    }
};
