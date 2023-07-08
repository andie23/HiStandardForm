import { mount } from '@vue/test-utils'
import FormComponent from '@/FormComponent.vue'
import { sleep } from "@/utils"


const header = (wrapper: any) => wrapper.get('[data-test="header"]')

const backBtn = (wrapper: any) => wrapper.get('[data-test-id="back-button"]')

const nextBtn = (wrapper: any) => wrapper.get('[data-test-id="next-button"]')

describe('Form rendering test', () => {
  it('Renders form with basic state adapted from the form declaration', async () => {
    // Arrange
    const wrapper = mount(FormComponent, {
        props: {
            fields: [
                {
                  id: "hello_world",
                  helpText: "Hello World",
                  type: "Text"
                }
            ],
            onFinish: () => { /** N/A */ }
        }
    })
    await sleep(500);
    await wrapper.vm.$nextTick();
    // act and assert
    expect((await header(wrapper)).text()).toMatch("Hello World")
    expect((await wrapper.get('[data-test="form-element"]'))).toBeDefined()
    expect((await wrapper.findAll('[data-test="button"]'))).toHaveLength(4)
  })
})

describe('Form navigation test', () => {
  const testForm =  {
    props: {  
        fields: [
          {
            id: "first_page",
            helpText: "First page",
            type: "Text",
            isRequired: () => false
          },
          {
            id: "second_page",
            helpText: "Second page",
            type: "Text",
            isRequired: () => false
          }
        ],
        onFinish: () => { /** N/A */ }
    }
  }

  it('Navigates to the next page when two fields are present', async () => {
    // Arrange
    const wrapper = mount(FormComponent, testForm)
    // Act
    await sleep(500)
    await wrapper.vm.$nextTick()

    expect((await header(wrapper)).text()).toMatch('First page')
    // Assert
    await nextBtn(wrapper).trigger('click')

    await sleep(500)
    await wrapper.vm.$nextTick()

    expect((await header(wrapper)).text()).toMatch('Second page')
  })

  it('Navigates to the previous page when triggered on the second page', async () => {
      // Arrange
      const wrapper = mount(FormComponent, testForm)
      // Act
      await sleep(500)
      await wrapper.vm.$nextTick()

      expect((await header(wrapper)).text()).toMatch('First page');
      (await nextBtn(wrapper)).trigger('click')

      await sleep(500)
      await wrapper.vm.$nextTick()

      expect((await header(wrapper)).text()).toMatch('Second page');
      (await backBtn(wrapper)).trigger('click')

      await sleep(500)
      await wrapper.vm.$nextTick()

      expect((await header(wrapper)).text()).toMatch('First page')    
  })

  it('Finishes the form when end of form is reached', async () => {
    // Arrange
    const wrapper = mount(FormComponent, testForm)
    // Act
    await sleep(500)
    await wrapper.vm.$nextTick()


    expect((await header(wrapper)).text()).toMatch('First page');
    (await nextBtn(wrapper)).trigger('click')

    await sleep(500)
    await wrapper.vm.$nextTick()

    expect((await header(wrapper)).text()).toMatch('Second page');
    (await nextBtn(wrapper)).trigger('click')

    await sleep(500)
    await wrapper.vm.$nextTick()

    expect((await header(wrapper)).text()).toMatch('Second page')   
  })
})