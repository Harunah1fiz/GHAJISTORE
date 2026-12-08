import * as model from "../categoryModel.js";
import categoriesView from "../views/categoriesView.js";

const ControlcategoryDetail = async function (id) {
  console.log("control category detail");
  categoriesView.renderSpinner();
  const category = await model.getCategory(id);
  console.log(category);
  categoriesView.render(category);
};

const controlEditCategory = async function (id, data) {
  try {
    await model.editCategory(id, data);
    const updatedCategory = await model.getCategory(id);
    categoriesView.render(updatedCategory);
    //
    categoriesView.close();
    //reload page to reflect changes in category list
    window.location.reload();
  } catch (err) {
    console.error("Error editing category:", err);
  }
};

const controlAddCategoryModel = function () {
  categoriesView.openAddNewCategoryDialog();
}
const init = function () {
  console.log("hello");
  categoriesView.addHandlerOpen(ControlcategoryDetail);
  categoriesView.addHandlerCloseAdd();
  categoriesView.addHandlerOpenAdd(controlAddCategoryModel);
  categoriesView.addHandlerClose();
  categoriesView.addHandlerEditCategory(controlEditCategory);
};
init();
lucide.createIcons();
