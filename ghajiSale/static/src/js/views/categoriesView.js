import ModalView from "./modelView.js";

class categoriesView extends ModalView{
    _parentElement = document.querySelector('.modal-detail')
    _superParent = document.querySelector('.categoriesContainer');
    _quickViewmodel = document.querySelector("[data-model='category-quick-view']");
    _cancelBtn = document.querySelectorAll(".exit");

    addHandlerOpenAdd(handler){
        this._superParent.addEventListener("click", (e) => {
            const addBtn = e.target.closest(".addCategory");
            console.log();
            console.log(addBtn);
            if (!addBtn) return;
            handler();
        });
    }
    addHandlerCloseAdd(){
        this._cancelBtn.forEach((btn) => {
            btn.addEventListener("click", () => {
                this.closeAddNewCategoryDialog();
            });
    })
}
    openAddNewCategoryDialog(){
        document.querySelector('[data-modal="add-category"]').classList.remove('hidden')
    }
    closeAddNewCategoryDialog(){
        document.querySelector('[data-modal="add-category"]').classList.add('hidden')
    }
    addHandlerEditCategory(handler){
        this._parentElement.addEventListener("click", (e) => {
            const saveBtn = e.target.closest(".saveChanges");
            if (!saveBtn) return;
            const id = saveBtn.dataset.id;
            const name = this._parentElement.querySelector(".categoryName").value;
            const description = this._parentElement.querySelector(".categoryDescription").value;
            console.log(name, description);
            handler(id, { name, description });
        });
    }
    _generateMarkup(){
    return ` 

                                <div class="model-header">
                                <h2 class="text-xl font-semibold">Detail of ${this._data.name}</h2>
                                    <button class="close close-modal"><i data-lucide="x" class="w-5 h-5"></i></button>
                                </div>
                                <section class="model-body " >
                                    <div class="modalContent">
                                    <div class="flex gap-1.5 w-full ">
                                    <figure class="w-50 flex-1">
                                        <img src="/static/src/images/product-placeholder.svg" alt="Category placeholder" class="w-32 h-32">
                                    </figure>
                                    <ul class=" flex-2">
                                        <li>
                                            <p>Category:</p><input type="text" class="categoryName" value="${this._data.name}">
                                        </li>
                                        <li class="text-sm">
                                            <p>Total Product:</p><span>${this._data.productCount}</span>
                                        </li>
                                        <li class="text-sm">
                                            <p class="">Active Product:</p> <span class="">${this._data.activeProducts}</span>
                                        </li>
                                        <li>
                                            <p>Description:</p><textarea class="categoryDescription">${this._data.description || 'No description available.'}</textarea>
                                        </li>
                                    </ul>
                                    </div>
                                    <div class="totalEarning flex justify-between items-center mt-4 border-t pt-4">
                                            <p class="font-bold text-xl">Total Earning:</p>
                                            <div class=" font-medium text-xl text-green-600">$${this._data.totalProfit}</div>
                                    </div>
                                    <div class="modalActions flex justify-end gap-3 mt-4">
                                        <button class=" cancelChanges neo-btn neutral neo-actions px-3 close-modal">cancel</button>
                                        
                                        <button class="px-3 saveChanges neo-btn success neo-actions" data-id="${this._data.id}">Save Changes</button>
                                    </div>
                                    </div>
                                    </section>
                            
    `
}

}

export default new categoriesView()