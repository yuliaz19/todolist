import { Locator, Page } from "@playwright/test";
import { faker } from "@faker-js/faker/locale/en";

export class ToDoPage {
  readonly url = "https://todo-app.tallinn-learning.ee/#/";
  readonly page: Page;
  readonly textInput: Locator;
  readonly itemLabel: Locator;
  readonly completedFilter: Locator;
  readonly activeFilter: Locator;
  readonly allFilter: Locator;
  readonly itemToggle: Locator;
  readonly clearCompletedButton: Locator;
  readonly itemButton: Locator;
  readonly closeButton: Locator;
  readonly toDoItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.textInput = page.getByTestId("text-input");
    this.itemLabel = page.getByTestId("todo-item-label");
    this.completedFilter = page.getByRole("link", { name: "Completed" });
    this.activeFilter = page.getByRole("link", { name: "Active" });
    this.allFilter = page.getByRole("link", { name: "All" });
    this.itemToggle = page.getByTestId("todo-item-toggle");
    this.clearCompletedButton = page.getByRole("button", {
      name: "Clear completed",
    });
    this.itemButton = page.getByTestId("todo-item-button");
    this.closeButton = page.getByRole("button", { name: "×" });
    this.toDoItem = page.getByTestId("todo-item");
  }
  async open() {
    await this.page.goto(this.url);
  }

  //    async addItem(taskName:string){
  //        await this.textInput.fill(taskName);
  //        await this.textInput.press('Enter');
  //    }

  async addItems(count: number) {
    const tasks: string[] = [];
    for (let i = 0; i < count; i++) {
      const taskName = faker.lorem.word();
      await this.textInput.fill(taskName);
      await this.textInput.press("Enter");
      tasks.push(taskName);
    }
    return tasks;
  }

  async selectCompletedFilter() {
    await this.completedFilter.click();
  }

  async selectActiveFilter() {
    await this.activeFilter.click();
  }

  async selectAllFilter() {
    await this.allFilter.click();
  }

  async selectToggle() {
    await this.itemToggle.click();
  }

  async clearCompleted() {
    await this.clearCompletedButton.click();
  }

  async deleteItem() {
    await this.itemButton.click();
  }

  async closeItem() {
    await this.closeButton.click();
  }

  async renameItem(): Promise<string> {
    await this.itemLabel.dblclick();
    const newTaskName = faker.lorem.word();
    await this.toDoItem.getByTestId("text-input").fill(newTaskName);
    await this.toDoItem.getByTestId("text-input").press("Enter");
    return newTaskName;
  }
}
